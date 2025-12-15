import { ref } from 'vue';
export function useUpload () {
  const files = ref<File[]>([]);
  const dropdownOpenIndex = ref<number | null>(null);
  const errorMessage = ref<string>('');
  const isLoading = ref<boolean>(false);
  const inputElement = ref<HTMLInputElement | null>(null);
  function onFileChange (event: Event) {
    const target = event.target as HTMLInputElement;
    const fileList = Array.from(target.files as FileList || []);
    const invalidFiles = fileList.filter(file => !file.type.includes('image/png') && !file.type.includes('image/jpeg') && !file.type.includes('image/webp'));


    if (invalidFiles.length > 0) {
      errorMessage.value = '許可されるのは PNG、JPG、JPEG、WEBP ファイルのみです。';
      return;
    }
    files.value = fileList;
  }

  const filePreview = (file: File): string => {
    return URL.createObjectURL(file);
  }

  const toggleDropdown = (index: number) => {
    if (dropdownOpenIndex.value === index) {
      dropdownOpenIndex.value = null;
      return
    }
    dropdownOpenIndex.value = index;
  }

  const moveImage = (from: number, to: 'up' | 'down') => {
    const images = [...files.value];
    if (to === 'up') {
      if (from === 0) return;
      const [movedImage] = images.splice(from, 1);
      images.splice(from - 1, 0, movedImage);
    } else {
      if (from === images.length - 1) return;
      const [movedImage] = images.splice(from, 1);
      images.splice(from + 1, 0, movedImage);
    }
    files.value = images;
    dropdownOpenIndex.value = null;
  }

  const deleteImage = (index: number) => {
    const images = [...files.value];
    images.splice(index, 1);
    files.value = images;
    dropdownOpenIndex.value = null;
  }

  const rotateImage = (index: number, degree: number) => {
    const images = [...files.value];
    const image = images[index];
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = new Image();
    img.src = URL.createObjectURL(image);

    img.onload = () => {
      const width = img.width;
      const height = img.height;
      const angle = degree * Math.PI / 180;
      const sin = Math.sin(angle);
      const cos = Math.cos(angle);
      const newWidth = Math.abs(width * cos) + Math.abs(height * sin);
      const newHeight = Math.abs(width * sin) + Math.abs(height * cos);

      canvas.width = newWidth;
      canvas.height = newHeight;

      ctx.translate(newWidth / 2, newHeight / 2);
      ctx.rotate(angle);
      ctx.drawImage(img, -width / 2, -height / 2);

      canvas.toBlob(blob => {
        if (!blob) return;
        const newFile = new File([blob], image.name, { type: image.type });
        images[index] = newFile;
        files.value = images;
      }, image.type, 1);
      dropdownOpenIndex.value = null;
    }
  }

  const saveImages = async () => {
    if (files.value?.length === 0) {
      errorMessage.value = '画像を選択してください。';
      return;
    }
    isLoading.value = true;
    errorMessage.value = '';

    const formData = new FormData();
    files.value.forEach((file, index) => {
      formData.append('file_' + index, file, file.name);
    });

    try {
      const response = await fetch('https://httpbin.org/post', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      console.log('応答を保存:', data);
      inputElement.value!.value = '';
      files.value = [];
      alert('画像が正常に保存されました。画像のアップロードを続行してください。');
    } catch (error) {
      console.error('画像の保存中にエラーが発生しました:', error);
      alert('画像の保存に失敗しました。');
    } finally {
      isLoading.value = false;
    }
  }

  return {
    onFileChange,
    moveImage,
    toggleDropdown,
    filePreview,
    files,
    dropdownOpenIndex,
    errorMessage,
    saveImages,
    isLoading,
    deleteImage,
    rotateImage,
    inputElement,
  }
}