import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import * as XLSX from 'xlsx'

// PDF导出
export async function exportToPDF(
  element: HTMLElement,
  filename: string = 'export.pdf',
  options: {
    title?: string
    orientation?: 'portrait' | 'landscape'
  } = {}
): Promise<void> {
  const { title, orientation = 'portrait' } = options

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation,
      unit: 'mm',
      format: 'a4',
    })

    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    const imgWidth = canvas.width
    const imgHeight = canvas.height
    const ratio = Math.min(pageWidth / imgWidth, pageHeight / imgHeight)
    const scaledWidth = imgWidth * ratio
    const scaledHeight = imgHeight * ratio

    if (title) {
      pdf.setFontSize(18)
      pdf.text(title, pageWidth / 2, 20, { align: 'center' })
      pdf.addImage(imgData, 'PNG', (pageWidth - scaledWidth) / 2, 30, scaledWidth, scaledHeight)
    } else {
      pdf.addImage(imgData, 'PNG', (pageWidth - scaledWidth) / 2, 10, scaledWidth, scaledHeight)
    }

    pdf.save(filename)
  } catch (error) {
    console.error('PDF export failed:', error)
    throw error
  }
}

// 简单文本PDF导出
export function exportTextToPDF(
  content: { title: string; text: string }[],
  filename: string = 'export.pdf'
): void {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = pdf.internal.pageSize.getWidth()
  let y = 20

  content.forEach((section, index) => {
    if (index > 0) {
      y += 10
    }

    // 标题
    pdf.setFontSize(14)
    pdf.setFont('helvetica', 'bold')
    pdf.text(section.title, 15, y)
    y += 8

    // 内容
    pdf.setFontSize(11)
    pdf.setFont('helvetica', 'normal')
    const lines = pdf.splitTextToSize(section.text, pageWidth - 30)
    
    lines.forEach((line: string) => {
      if (y > 280) {
        pdf.addPage()
        y = 20
      }
      pdf.text(line, 15, y)
      y += 6
    })
  })

  pdf.save(filename)
}

// Excel导出
export function exportToExcel<T extends Record<string, any>>(
  data: T[],
  filename: string = 'export.xlsx',
  options: {
    sheetName?: string
    headers?: { key: keyof T; label: string }[]
  } = {}
): void {
  const { sheetName = 'Sheet1', headers } = options

  // 如果提供了headers，按照headers顺序排列
  const exportData = headers
    ? data.map(item => {
        const row: Record<string, any> = {}
        headers.forEach(h => {
          row[h.label] = item[h.key]
        })
        return row
      })
    : data

  const worksheet = XLSX.utils.json_to_sheet(exportData)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName)

  XLSX.writeFile(workbook, filename)
}

// CSV导出
export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string = 'export.csv',
  headers?: { key: keyof T; label: string }[]
): void {
  const exportData = headers
    ? data.map(item => {
        const row: Record<string, any> = {}
        headers.forEach(h => {
          row[h.label] = item[h.key]
        })
        return row
      })
    : data

  const worksheet = XLSX.utils.json_to_sheet(exportData)
  const csv = XLSX.utils.sheet_to_csv(worksheet)

  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
  URL.revokeObjectURL(link.href)
}

// JSON导出
export function exportToJSON(
  data: any,
  filename: string = 'export.json'
): void {
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
  URL.revokeObjectURL(link.href)
}