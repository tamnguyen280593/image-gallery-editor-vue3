# upload-images

## Project Setup

```sh
yarn
```

### Compile and Hot-Reload for Development

```sh
yarn dev
```

### Type-Check, Compile and Minify for Production

```sh
yarn build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
yarn test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
yarn lint
```

### Custom feature

I have added the feature to rotate images by 90 degrees.
When you click on [90度回転], the image will be rotated by 90 degrees by drawing the image onto a canvas. After using the canvas API to rotate the image, I convert it back into a blob with no loss in image quality and reassign it to the state `files`. When the [保存] button is clicked, the rotated images are sent to the API.