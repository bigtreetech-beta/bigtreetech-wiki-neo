import React, { useState } from 'react';
import Translate, { translate } from '@docusaurus/Translate';
import { BaseCard } from '@neko_vecter/component-cards';
import styles from './styles.module.css';

interface ResourceCardProps {
    title: string;
    fileUrl: string;
    fileName: string;
    /** Model format inside an archive, e.g. STEP. */
    fileType?: string;
}

const icons = {
    model: 'M12 2 21 7v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5',
    pdf: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z M14 2v6h6 M8 11h3v6h5 M8 17h3 M14 14h2',
    cfg: 'M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 4l-4 16',
    view: 'M7 17 18 6 M7 6h11v11',
    download: 'M12 3v12m-5-5 5 5 5-5 M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4',
};

function Icon({ name }: { name: keyof typeof icons }) {
    return (
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={icons[name]} />
        </svg>
    );
}

// GitHub's blob page is for viewing. A cross-origin download attribute alone
// can open plain-text configuration files in the browser instead of saving them.
async function saveFile(url: string, fileName: string) {
    const response = await fetch(url, { credentials: 'omit', signal: AbortSignal.timeout(90000) });
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
        throw new Error('File unavailable');
    }
    const file = await response.blob();
    if (!file.size) throw new Error('Empty file');

    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = fileName;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}

export function ResourceCard({ title, fileUrl, fileName, fileType }: ResourceCardProps) {
    const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
    const extension = fileName.slice(fileName.lastIndexOf('.') + 1).toUpperCase();
    const format = fileType && fileType !== extension ? `${fileType} · ${extension}` : extension;
    const kind = extension === 'CFG' ? 'cfg' : extension === 'PDF' ? 'pdf' : 'model';
    const github = fileUrl.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\/(.+)$/);
    const viewLabel = translate({ id: 'resourceCard.view', message: '查看' });
    const downloadLabel = status === 'loading'
        ? translate({ id: 'resourceCard.loading', message: '获取中…' })
        : translate({ id: 'resourceCard.download', message: '下载' });

    async function download() {
        if (!github) return;
        setStatus('loading');
        try {
            await saveFile(`https://raw.githubusercontent.com/${github[1]}/${github[2]}`, fileName);
            setStatus('idle');
        } catch {
            setStatus('error');
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles[kind]}><Icon name={kind} /></div>
                <div className={styles.details}>
                    <div className={styles.heading}>
                        <strong>{title}</strong>
                        <span className={styles.format}>{format}</span>
                    </div>
                    <div className={styles.filename}>{fileName}</div>
                </div>
                <div className={styles.actions}>
                    <BaseCard className={styles.view} href={fileUrl} icon={<Icon name="view" />}
                        aria-label={`${viewLabel} ${fileName}`}>
                        {viewLabel}
                    </BaseCard>
                    {github && (
                        <button type="button" className={styles.download} onClick={download}
                            disabled={status === 'loading'} aria-busy={status === 'loading'}
                            aria-label={`${downloadLabel} ${fileName}`}>
                            <Icon name="download" />
                            {downloadLabel}
                        </button>
                    )}
                </div>
                {status === 'error' && (
                    <div role="alert" className={styles.error}>
                        <Translate id="resourceCard.error">下载失败。请点击“查看”前往 GitHub 下载。</Translate>
                    </div>
                )}
            </div>
        </div>
    );
}
