import QRCode from 'qrcode';

export async function generateQrDataUrl(
  targetUrl: string,
  options?: { width?: number; darkColor?: string; lightColor?: string }
): Promise<string> {
  return QRCode.toDataURL(targetUrl, {
    width: options?.width ?? 512,
    margin: 2,
    errorCorrectionLevel: 'H',
    color: {
      dark: options?.darkColor ?? '#121212',
      light: options?.lightColor ?? '#FFFFFF',
    },
  });
}

/**
 * Downloads a crisp 1024x1024 branded PNG QR card ready for local printing.
 */
export async function downloadBrandedQrPng(params: {
  targetUrl: string;
  filename: string;
  title: string;
  subtitle: string;
}): Promise<void> {
  const { targetUrl, filename, title, subtitle } = params;
  const qrDataUrl = await generateQrDataUrl(targetUrl, {
    width: 820,
    darkColor: '#121212',
    lightColor: '#FFFFFF',
  });

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1180;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Warm ivory card background with gold border
  ctx.fillStyle = '#FFFDF7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 14;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  // Header band
  ctx.fillStyle = '#6B0F0F';
  ctx.fillRect(27, 27, canvas.width - 54, 150);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 44px "Noto Sans Gujarati", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, canvas.width / 2, 95);

  ctx.fillStyle = '#E8CC6B';
  ctx.font = '600 28px "Noto Sans Gujarati", sans-serif';
  ctx.fillText(subtitle, canvas.width / 2, 145);

  // Draw QR code
  const qrImg = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = qrDataUrl;
  });

  ctx.drawImage(qrImg, (canvas.width - 780) / 2, 220, 780, 780);

  // Footer URL text
  ctx.fillStyle = '#4E0909';
  ctx.font = '600 26px sans-serif';
  ctx.fillText('શ્રી ગાયત્રી જ્યોતિષ — દેલવાડા, તા. ઉના', canvas.width / 2, 1065);

  ctx.fillStyle = '#57534E';
  ctx.font = '22px sans-serif';
  const displayUrl = targetUrl.length > 56 ? `${targetUrl.slice(0, 53)}...` : targetUrl;
  ctx.fillText(displayUrl, canvas.width / 2, 1115);

  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
