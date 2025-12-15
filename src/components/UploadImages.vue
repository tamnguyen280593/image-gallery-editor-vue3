<script setup lang="ts">
import {useUpload} from '@/composables/useUpload'

const { onFileChange, deleteImage, moveImage, toggleDropdown, filePreview, files, dropdownOpenIndex, errorMessage, saveImages, rotateImage, isLoading, inputElement } = useUpload()
</script>
<template>
  <div class="main">
    <div class="content">
      <div id="imageList" class="image-list">
        <div v-for="(file, index) in files" :key="index" class="image-item">
          <img :src="filePreview(file)" alt="Image">
          <div class="image-action">
            <button class="dropdown-button" @click="toggleDropdown(index)">設定</button>
            <div v-if="dropdownOpenIndex === index" :class="['dropdown-option', { open: true }]">
              <button @click="rotateImage(index, 90)" class="rotate-90">90度回転</button>
              <button @click="moveImage(index, 'up')" :disabled="index === 0" class="up-button">左へ移動</button>
              <button @click="moveImage(index, 'down')" :disabled="index === files.length - 1" class="down-button">右へ移動
              </button>
              <button @click="deleteImage(index)" class="delete-button">削除</button>
            </div>
          </div>
        </div>
      </div>
      <div class="content-input">
        <i class="fa-regular fa-folder-open"></i> ファイルを選択する
        <input ref="inputElement" type="file" id="fileInput" multiple @change="onFileChange">
      </div>
      <div v-if="errorMessage" class="errorText">{{ errorMessage }}</div>
      <div class="content-buttons">
        <button @click="saveImages" id="saveButton">保存</button>
      </div>
      <div v-if="isLoading" class="loading"></div>
    </div>
    <div class="sidebar effect-shine">商品写真</div>
  </div>
</template>
<style lang="scss" scoped>


.main {
  display: flex;
  column-gap: 20px;
  flex-direction: row-reverse;
  max-width: 1000px;
  margin: 0 auto;
}

.sidebar {
  width: 25%;
  background-color: #f8f8f8;
  color: #000;
  padding: 20px;
}

.content {
  position: relative;
  width: calc(75% - 20px);

  .loading {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 0.8);
    align-items: center;
    justify-content: center;
    display: flex;
    &:before {
      font-family: "Font Awesome 6 Free";
      display: inline-block;
      font-weight: 900;
      margin-right: 5px;
      content: "\f110";
      animation: spin 1s linear infinite;
    }
  }

  .content-input {
    width: 300px;
    background-color: #ececec;
    color: #000;
    padding: 5px;
    position: relative;
    border-radius: 5px;
    text-align: center;
    transition: 0.3s;

    &:hover {
      background-color: #d8d2d2;
    }

    input {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
    }
  }

  .errorText {
    color: #d21c1c;
    margin-top: 5px;
    font-size: 12px;
  }
}

.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  .image-item {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    width: calc((100% - 20px) / 3);
    position: relative;
    border: 1px solid #ccc;

    &:before {
      content: "";
      width: 100%;
      padding-top: 80%;
    }

    img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      padding: 5px;
    }

    button {
      margin-left: 5px;
    }

    .image-action {
      position: absolute;
      top: 5px;
      right: 5px;
      width: 100%;
      text-align: right;

      button {
        margin: 0;
      }

      .dropdown-button {
        background-color: rgba(0, 0, 0, 0.5);
        border: none;
        padding: 10px 15px;
        border-radius: 5px;
        color: #fff;
        cursor: pointer;
        transition: 0.3s;

        &:hover {
          background-color: #000;
        }
      }

      .dropdown-option {
        background-color: #fff;
        border-radius: 3px;
        padding: 5px;
        position: absolute;
        top: 0;
        right: 0;
        width: 120px;
        opacity: 0;
        visibility: hidden;
        transition: 0.3s;

        &.open {
          opacity: 1;
          visibility: visible;
        }

        button {
          position: relative;
          display: block;
          width: 100%;
          margin: 0;
          padding: 5px 0;
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
          transition: 0.3s;

          &:not(:disabled):hover {
            color: #d21c1c;
          }

          &:disabled {
            cursor: no-drop;
          }

          & + button {
            border-top: 1px solid #ccc;
          }

          &:before {
            font-family: "Font Awesome 6 Free";
            display: inline-block;
            font-weight: 900;
            margin-right: 5px;
          }

          &.rotate-90:before {
            content: "\f021";
          }

          &.up-button:before {
            content: "\f060";
          }

          &.down-button:before {
            content: "\f061";
          }

          &.delete-button:before {
            content: "\f2ed";
          }
        }
      }
    }
  }
}

.content-buttons {
  text-align: center;

  button {
    margin-top: 40px;
    background-color: #00d9aa;
    width: 100%;
    max-width: 70%;
    color: #fff;
    padding: 10px;
    border: none;
    cursor: pointer;
    transition: 0.3s;

    &:hover {
      background-color: #0aad8a;
    }
  }
}


/* Responsive */
@media (max-width: 768px) {
  .main {
    flex-direction: column;
    row-gap: 40px;
  }
  .content {
    width: 100%;
  }
  .sidebar {
    width: 100%;
  }
  .content-input {
    width: 220px;
  }
  .content-buttons button {
    margin-top: 20px;
  }
}

@media (max-width: 640px) {
  .content-buttons button {
    max-width: 100%;
  }

  .image-list {
    .image-item {
      width: calc((100% - 10px) / 2);
    }

    .image-action {
      .dropdown-button {
        padding: 6px 10px;
        font-size: 12px;
      }

      .dropdown-option {
        button {
          font-size: 12px;
        }

        width: 100px;
      }
    }
  }
}


/* Animation */

@-webkit-keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

</style>