import React from 'react';
import Translate from '@docusaurus/Translate';
import { BaseCard } from '@neko_vecter/component-cards';
import styles from './styles.module.css';

interface PurchaseCardProps {
    product: string;
    store: 'biqu' | 'taobao';
    href: string;
}

export function PurchaseCard({ product, store, href }: PurchaseCardProps) {
    return (
        <div className={styles.container}>
            <BaseCard
                className={styles.card}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                icon={
                    <svg className={styles.bag} aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M4 7h16l1 13a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20L4 7zM8 10V6a4 4 0 1 1 8 0v4" />
                    </svg>
                }>
                <span className={styles.body}>
                    <span className={styles.details}>
                        <strong>{product}</strong>
                        <span className={styles.store}>
                            {store === 'taobao'
                                ? <Translate id="purchaseCard.taobao">淘宝</Translate>
                                : <Translate id="purchaseCard.biqu">BIQU 官方商城</Translate>}
                        </span>
                    </span>
                    <span className={styles.action}>
                        <Translate id="purchaseCard.buy">立即购买</Translate>
                        <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17">
                            <path d="M6 18 18 6M6 6h12v12" />
                        </svg>
                    </span>
                </span>
            </BaseCard>
        </div>
    );
}
