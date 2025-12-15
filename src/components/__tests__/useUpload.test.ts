import { test, expect, vitest } from 'vitest'
import { useUpload } from '@/composables/useUpload'
import { nextTick } from 'vue'

test('useUpload', async () => {
    const file = new File([''], 'test.png', { type: 'image/png' })

    const { onFileChange, files, errorMessage } = useUpload()

    const event = new Event('change', { bubbles: true })
    Object.defineProperty(event, 'target', {
        value: {
            files: [file],
        },
    })

    onFileChange(event)

    await nextTick()

    expect(files.value.length).toBe(1)
    expect(files.value[0]).toBe(file)
    expect(errorMessage.value).toBe('')
});

test('useUpload: filter invalid image', async () => {
    const sampleFiles = [
        new File([''], 'test.txt', { type: 'text/plain' }),
        new File([''], 'test.png', { type: 'image/png' }),
        new File([''], 'test.jpg', { type: 'image/jpeg' }),
        new File([''], 'test.webp', { type: 'image/webp' }),
    ]

    const { onFileChange, files } = useUpload()

    const event = new Event('change', { bubbles: true })
    Object.defineProperty(event, 'target', {
        value: {
            files: sampleFiles,
        },
    })
    onFileChange(event);
    await nextTick()
    expect(files.value.length).toBe(0)
});

test('useUpload: moveImage', async () => {
    const sampleFiles = [
        new File([''], 'test1.png', { type: 'image/png' }),
        new File([''], 'test2.png', { type: 'image/png' }),
        new File([''], 'test3.png', { type: 'image/png' }),
    ]

    const { moveImage, files } = useUpload()

    files.value = sampleFiles

    moveImage(0, 'down')
    expect(files.value[0].name).toBe('test2.png')

    moveImage(2, 'up')
    expect(files.value[2].name).toBe('test1.png')
});

test('useUpload: deleteImage', async () => {
    const sampleFiles = [
        new File([''], 'test1.png', { type: 'image/png' }),
        new File([''], 'test2.png', { type: 'image/png' }),
        new File([''], 'test3.png', { type: 'image/png' }),
    ]

    const { deleteImage, files } = useUpload()

    files.value = sampleFiles

    deleteImage(1)
    expect(files.value.length).toBe(2)
    expect(files.value[0].name).toBe('test1.png')
    expect(files.value[1].name).toBe('test3.png')
});

test('useUpload: toggleDropdown', async () => {
    const { toggleDropdown, dropdownOpenIndex } = useUpload()

    toggleDropdown(0)
    expect(dropdownOpenIndex.value).toBe(0)

    toggleDropdown(0)
    expect(dropdownOpenIndex.value).toBe(null)
});

test('useUpload: saveImages', async () => {
    global.alert = vitest.fn()
    const sampleFiles = [
        new File([''], 'test1.png', { type: 'image/png' }),
    ]

    const { saveImages, files, isLoading } = useUpload()

    files.value = sampleFiles
    await saveImages()
    expect(isLoading.value).toBe(false)
});