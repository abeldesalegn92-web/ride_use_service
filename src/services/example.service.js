const exampleService = {
  async listExamples() {
    return [
      { id: 1, name: 'Example A' },
      { id: 2, name: 'Example B' },
    ];
  },
};

module.exports = { exampleService };

