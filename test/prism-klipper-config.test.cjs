const assert = require('node:assert/strict');
const {test} = require('node:test');
const {Prism} = require('prism-react-renderer');
const grammar = require('../src/theme/prism-klipper-config.ts').default;

function tokens(source) {
  const values = {};
  function visit(token) {
    if (typeof token === 'string') return token;
    if (Array.isArray(token)) return token.map(visit).join('');
    const text = visit(token.content);
    (values[token.type] ??= []).push(text);
    return text;
  }
  assert.equal(visit(Prism.tokenize(source, grammar)), source);
  return values;
}

test('keeps serial paths, bus names and MCU-qualified pins intact', () => {
  const path = '/dev/serial/by-id/usb-Klipper_rp2040_btt_acc-if00';
  const result = tokens([
    'serial: ' + path,
    'cs_pin: btt_adxl345:gpio9',
    '  endstop_pin = ^!EBBCan:PB4 # PA3',
    'pin: ~P0.12',
    'spi_bus: spi1_gpio8_gpio11_gpio10',
    'i2c_bus: i2c3_PB3_PB4',
  ].join('\n'));
  assert.deepEqual(result.serial, [path]);
  assert.deepEqual(result.variable.map(key => key.trim()),
    ['serial', 'cs_pin', 'endstop_pin', 'pin', 'spi_bus', 'i2c_bus']);
  assert.deepEqual(result.klipper_pin, ['btt_adxl345:gpio9', '^!EBBCan:PB4', '~P0.12']);
  assert.deepEqual(result.constant, ['spi1_gpio8_gpio11_gpio10', 'i2c3_PB3_PB4']);
  assert.equal(result.klipper_num, undefined);
});

test('highlights each board pin alias without treating reserved labels as pins', () => {
  const result = tokens([
    '[board_pins]',
    'aliases:',
    '    ; EXP1 header',
    '    EXP1_1=PE9, EXP1_2=PE10, # IGNORE=PA0',
    '    EXP1_9=<GND>, EXP1_10=<5V>,',
    '',
    '    EXP2_1 = PB14, EXP2_2 = PB13',
    'aliases_aux: LED=gpio9, SPARE=<NC>',
    '[mcu]',
    'serial: /dev/serial0',
    'name: OTHER=PA1',
  ].join('\r\n'));
  assert.deepEqual(result.variable, [
    'aliases', 'EXP1_1', 'EXP1_2', 'EXP1_9', 'EXP1_10', 'EXP2_1', 'EXP2_2',
    'aliases_aux', 'LED', 'SPARE', 'serial', 'name',
  ]);
  assert.deepEqual(result.klipper_pin, ['PE9', 'PE10', 'PB14', 'PB13', 'gpio9']);
  assert.deepEqual(result.constant, ['<GND>', '<5V>', '<NC>']);
  assert.deepEqual(result.serial, ['/dev/serial0']);
});

test('recognizes UUIDs, sensor names and scalar values only in context', () => {
  const result = tokens([
    'canbus_uuid: ABCdef123456',
    'canbus_uuid: YOUR_UUID',
    'canbus_uuid: 0123456789abc',
    'name: 11aa22bb33cc',
    'sensor_type: ATC Semitec 104GT-2 ; sensor',
    'interpolate: False',
    'offset: -1.25, 0, 21.42',
  ].join('\r\n'));
  assert.deepEqual(result.canuuid, ['ABCdef123456', 'YOUR_UUID']);
  assert.deepEqual(result.klipper_sensor, ['ATC Semitec 104GT-2']);
  assert.deepEqual(result.boolean, ['False']);
  assert.deepEqual(result.klipper_num, ['-1.25', '0', '21.42']);
});

test('keeps include sections, comments and macro commands separate', () => {
  const result = tokens([
    '[include feeder.cfg]',
    '[gcode_macro NEBULA_LOAD_FILAMENT]',
    'gcode:',
    '  G28',
    '  G1 E{load_distance} F{load_speed}',
    '  SAVE_GCODE_STATE NAME=tmp_load_state',
    '  ; pin: PA1',
    '# [mcu]',
  ].join('\n'));
  assert.deepEqual(result.section, ['[include feeder.cfg]', '[gcode_macro NEBULA_LOAD_FILAMENT]']);
  assert.deepEqual(result.variable, ['gcode']);
  assert.deepEqual(result.function, ['G28', 'G1', 'SAVE_GCODE_STATE']);
  assert.deepEqual(result.template, ['{load_distance}', '{load_speed}']);
  assert.deepEqual(result.comment, ['; pin: PA1', '# [mcu]']);
  assert.equal(result.klipper_pin, undefined);
});
