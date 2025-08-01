<template>
  <div v-if="word" class="card">
    <div class="question">
      <p><strong>Vietnamese:</strong> {{ word.vietnamese }}</p>
    </div>

    <div class="inputs">
      <i class="united kingdom flag"></i>
      <input
        type="text"
        v-model="answerEnglish"
        placeholder="Enter English translation"
        class="input-box"
      />
      <i class="germany flag"></i>
      <input
        type="text"
        v-model="answerGerman"
        placeholder="Enter German translation"
        class="input-box"
      />
      <button @click="checkAnswer" class="submit-btn">Submit</button>
    </div>

    <p v-if="feedback" :class="['feedback', isCorrect ? 'correct' : 'incorrect']">{{ feedback }}</p>
  </div>
</template>

<script>
export default {
  name: 'VocabTest',
  props: ['word'],
  data() {
    return {
      answerEnglish: '',
      answerGerman: '',
      feedback: ''
    };
  },
  methods: {
    checkAnswer() {
      const correctEnglish = this.answerEnglish === this.word.english;
      const correctGerman = this.answerGerman === this.word.german;

      if (correctEnglish && correctGerman) {
        this.feedback = 'Correct in both English and German!';
      } else if (correctEnglish) {
        this.feedback = `English is correct, but the German is: ${this.word.german}`;
      } else if (correctGerman) {
        this.feedback = `German is correct, but the English is: ${this.word.english}`;
      } else {
        this.feedback = `Wrong! English: ${this.word.english}, German: ${this.word.german}`;
      }

      this.answerEnglish = '';
      this.answerGerman = '';
    }
  },
  computed: {
  isCorrect() {
    return this.feedback === 'Correct in both English and German!';
  }
}
};
</script>

<style scoped>
.card {
  background: #f9f9f9;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
.question {
  font-size: 18px;
  margin-bottom: 20px;
}
.inputs {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 15px;
}
.input-box {
  padding: 8px 12px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
.submit-btn {
  padding: 8px 16px;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.submit-btn:hover {
  background-color: #2563eb;
}
.feedback {
  font-weight: bold;
  font-size: 16px;
}

.correct {
  color: #16a34a;
}

.incorrect {
  color: #dc2626;
}
</style>
