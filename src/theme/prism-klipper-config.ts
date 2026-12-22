// Match a whole setting before tokenizing its value. Identifiers such as
// i2c_bus and usb-Klipper_rp2040 contain digits that aren't numbers or pins.
export default {
  comment: /[;#].*/,
  section: {
    pattern: /^[ \t]*\[[^\]\r\n]+\]/m,
    alias: 'selector',
    inside: {punctuation: /[\[\]]/},
  },
  klipper_section_config: {
    pattern: /^[ \t]*\w+[ \t]*[:=].*/m,
    inside: {
      serial: {
        pattern: /(^[ \t]*serial[ \t]*[:=][ \t]*)\S+/i,
        lookbehind: true,
        alias: 'string',
      },
      canuuid: {
        pattern: /(^[ \t]*canbus_uuid[ \t]*[:=][ \t]*)(?:[a-f\d]{12}|YOUR_UUID)(?=\s|$)/i,
        lookbehind: true,
      },
      klipper_pin: {
        pattern: /(^[ \t]*(?:\w+_)?pin[ \t]*[:=][ \t]*)[!^~]*(?:\w+:)?[\w.]+(?=\s|$)/i,
        lookbehind: true,
      },
      klipper_sensor: {
        pattern: /(^[ \t]*sensor_type[ \t]*[:=][ \t]*)\S(?:.*\S)?/i,
        lookbehind: true,
      },
      constant: {
        pattern: /(^[ \t]*(?:spi|i2c)_bus[ \t]*[:=][ \t]*)\S+/i,
        lookbehind: true,
      },
      variable: /^[ \t]*\w+(?=[ \t]*[:=])/,
      boolean: /\b(?:true|false)\b/i,
      klipper_num: {
        pattern: /(^|[\s,:=])[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?=[\s,:]|$)/,
        lookbehind: true,
      },
    },
  },
  // Macro bodies can mix Jinja expressions, G-code and named commands.
  function: {
    pattern: /(^[ \t]*)[A-Z][A-Z0-9_]+(?=\s|$)/m,
    lookbehind: true,
    greedy: true,
  },
  template: {pattern: /\{[^{}\r\n]*\}/, alias: 'keyword'},
};
