const longestSide = 2000;

/**
 * Makes a phone photo small enough to send, as a JPG. Drawing it again also
 * leaves out hidden details such as where the photo was taken.
 */
export async function preparePhoto(file: File): Promise<Blob> {
  let image: ImageBitmap;
  try {
    image = await createImageBitmap(file);
  } catch {
    throw new Error("We could not open this photo. Please choose a JPG or PNG photo.");
  }
  const scale = Math.min(1, longestSide / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  const context = canvas.getContext("2d");
  if (context) {
    // See-through parts of a PNG would otherwise turn black.
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
  }
  image.close();
  const photo = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  if (!photo) throw new Error("We could not open this photo. Please try another one.");
  return photo;
}
