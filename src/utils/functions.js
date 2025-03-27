const validateFields = (fields) => {
  for (const [key, value] of Object.entries(fields)) {
    if (!value) {
      return { isValid: false, missingField: key };
    }
  }
  return { isValid: true };
};

module.exports = validateFields