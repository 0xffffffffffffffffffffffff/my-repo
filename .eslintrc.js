module.exports = {
    env: {
      commonjs: true,
      es2021: true,
      node: true,
    },
    extends: [
      'airbnb-base',
    ],
    parserOptions: {
      ecmaVersion: 13,
    },
    rules: {
      'semi': ['error', 'never'],
      'indent': ['error', 4],
      'max-len': ['error', { 'code': 200 }],
      'eqeqeq': ["error", "smart"],
      'no-return-await': ['warn'],
      'no-unused-vars': ['warn'],
      'no-underscore-dangle': ["error", { "allow": ["__main"] }],
      'no-plusplus': ["error", { "allowForLoopAfterthoughts": true }],
    },
  };
  