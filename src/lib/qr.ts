import QRCode from "qrcode";

/**
 * Generate a QR code as a base64 PNG data URL.
 * Used in both the HTML certificate view and the PDF renderer.
 */
export async function generateQrDataUrl(url: string): Promise<string> {
  return QRCode.toDataURL(url, {
    color: {
      dark: "#10201c",
      light: "#ffffff",
    },
    errorCorrectionLevel: "M",
    margin: 1,
    width: 200,
  });
}
