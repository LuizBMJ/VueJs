<template>
    <div class="form-todo form-group">
        <p>
            <input placeholder="nome" type="text" name="author" class="form-control" v-model="name">
        </p>
        <p>
            <textarea placeholder="Comentário" name="message" class="form-control" v-model="message"></textarea>
        </p>
        <button type="submit" class="btn btn-primary" @click="addCommentHandler">Comentar</button>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { addComment } from '../composables/useComments.js'

const name = ref('')
const message = ref('')

const addCommentHandler = () => {
    if (addComment(name.value, message.value)) {
        name.value = '';
        message.value = '';
    }
}
</script>
