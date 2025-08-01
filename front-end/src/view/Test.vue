<template>
  <div class="test-container">
    <h1 class="title">Vocabulary Test</h1>

    <VocabTest v-if="word" :word="word" />
    <div v-else class="no-word">
      <p>No words to test. Please add some first.</p>
    </div>
  </div>
</template>

<script>
import VocabTest from '../components/VocabTest.vue';
import { api } from '../helpers/helpers';

export default {
  name: 'Test',
  components: {
    VocabTest
  },
  data() {
    return {
      words: [],
      word: null
    };
  },
  async mounted() {
    this.words = await api.getWords();
    if (this.words.length > 0) {
      this.word = this.words[Math.floor(Math.random() * this.words.length)];
    }
  }
};
</script>

<style scoped>
.test-container {
  max-width: 500px;
  margin: 40px auto;
  padding: 20px;
  text-align: center;
  font-family: Arial, sans-serif;
}
.title {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
}
.no-word {
  font-size: 16px;
  color: #555;
}
</style>
