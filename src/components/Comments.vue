<template>  
    <div class="container">
        <h1>Comentários</h1>
        <hr>
        
        <FormToDo />
        
        <div class="list-container">
            <div class="list-group" v-for="(comment, index) in comments" :key="index">
                <div class="list-group-item">
                    <span class="comment__author">
                        Autor: <strong>{{ comment.name || 'Anônimo' }}</strong>
                    </span>
                    <p>{{ comment.message }}</p>
                    <div>
                        <a href="#" title="Excluir" @click.prevent="removeComment(index)">Excluir</a>
                    </div>
                </div>
            </div>
        </div>
        <hr>
    </div>  
</template>   

<script setup>
import { comments, removeComment } from '../composables/useComments.js'
import FormToDo from './FormToDo.vue'
</script>

