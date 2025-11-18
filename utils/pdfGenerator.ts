import { jsPDF } from "jspdf";
import { Sample } from "@/types/catalog";

export async function generateCatalogPDF(samples: Sample[], title: string = "Sample Catalog") {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  let yPosition = margin;

  // Title
  pdf.setFontSize(24);
  pdf.setFont("helvetica", "bold");
  pdf.text(title, margin, yPosition);
  yPosition += 15;

  // Date
  pdf.setFontSize(10);
  pdf.setFont("helvetica", "normal");
  pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, margin, yPosition);
  yPosition += 10;

  // Summary
  pdf.text(`Total Samples: ${samples.length}`, margin, yPosition);
  yPosition += 15;

  // Samples
  pdf.setFontSize(12);

  for (let i = 0; i < samples.length; i++) {
    const sample = samples[i];

    // Check if we need a new page
    if (yPosition > pageHeight - 60) {
      pdf.addPage();
      yPosition = margin;
    }

    // Sample header
    pdf.setFont("helvetica", "bold");
    pdf.text(`${i + 1}. ${sample.brand} - ${sample.category}`, margin, yPosition);
    yPosition += 7;

    // Sample details
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);

    const details = [
      `SKU: ${sample.sku}`,
      `Color: ${sample.colorCode}`,
      sample.cost ? `Price: $${sample.cost.toFixed(2)}` : null,
      `Description: ${sample.description}`,
    ].filter(Boolean);

    details.forEach((detail) => {
      if (detail) {
        const lines = pdf.splitTextToSize(detail, pageWidth - 2 * margin);
        lines.forEach((line: string) => {
          pdf.text(line, margin + 5, yPosition);
          yPosition += 5;
        });
      }
    });

    yPosition += 5;
  }

  // Save the PDF
  pdf.save(`${title.replace(/\s+/g, "-").toLowerCase()}-${Date.now()}.pdf`);
}

export async function generatePrintableSheet(samples: Sample[]) {
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const cols = 3;
  const rows = 2;
  const cellWidth = (pageWidth - margin * 2) / cols;
  const cellHeight = (pageHeight - margin * 2) / rows;

  let sampleIndex = 0;

  while (sampleIndex < samples.length) {
    if (sampleIndex > 0) {
      pdf.addPage();
    }

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (sampleIndex >= samples.length) break;

        const sample = samples[sampleIndex];
        const x = margin + col * cellWidth;
        const y = margin + row * cellHeight;

        // Draw cell border
        pdf.setDrawColor(200);
        pdf.rect(x, y, cellWidth, cellHeight);

        // Add sample info
        pdf.setFontSize(10);
        pdf.setFont("helvetica", "bold");
        pdf.text(sample.brand, x + 5, y + 8);

        pdf.setFontSize(8);
        pdf.setFont("helvetica", "normal");
        pdf.text(sample.category, x + 5, y + 13);
        pdf.text(`SKU: ${sample.sku}`, x + 5, y + 18);
        pdf.text(sample.colorCode, x + 5, y + 23);

        if (sample.cost) {
          pdf.setFont("helvetica", "bold");
          pdf.text(`$${sample.cost.toFixed(2)}`, x + 5, y + 28);
        }

        sampleIndex++;
      }
    }
  }

  pdf.save(`sample-sheet-${Date.now()}.pdf`);
}
