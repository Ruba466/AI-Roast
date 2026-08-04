import html2canvas from "html2canvas";
import { saveAs } from "file-saver";

export async function downloadRoast(cardRef) {
    if (!cardRef || !cardRef.current) return;

    try {
        const canvas = await html2canvas(cardRef.current, {
            backgroundColor: "#090d16", // Crisp dark background for screenshot
            scale: 3,
            useCORS: true,
            logging: false,
            allowTaint: true,
        });

        canvas.toBlob(blob => {
            if (blob) {
                saveAs(blob, `AI-Roast-${Date.now()}.png`);
            }
        }, "image/png");
    } catch (error) {
        console.error("Error generating roast image:", error);
    }
}