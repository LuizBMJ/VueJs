import { ref, watch } from 'vue'

const STORAGE_KEY = 'comments'

const saved = localStorage.getItem(STORAGE_KEY)
export const comments = ref(saved ? JSON.parse(saved) : [])

watch(comments, (newValue) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newValue))
}, { deep: true })

export const addComment = (name, message) => {
    if (message.trim() !== '') {
        comments.value.push({
            name: name,
            message: message
        });
        return true;
    }
    return false;
}

export const removeComment = (index) => {
    comments.value.splice(index, 1);
}