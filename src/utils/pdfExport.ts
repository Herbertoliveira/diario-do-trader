import jsPDF from 'jspdf';
import { TradeData } from '../types';

// Função simplificada para testar imagens
export const generateSimplePDF = async (trades: TradeData[]): Promise<void> => {
  if (trades.length === 0) {
    throw new Error('Nenhum dado para exportar');
  }

  console.log('=== TESTE SIMPLES DE PDF ===');
  console.log('Operações:', trades.length);
  
  const pdf = new jsPDF('p', 'mm', 'a4');
  let yPosition = 20;

  // Título
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  pdf.text('Teste de Imagens - Diário do Trader', 20, yPosition);
  yPosition += 30;

  // Verificar todas as operações com imagens
  let imageCount = 0;
  trades.forEach((trade, tradeIndex) => {
    if (trade.images && trade.images.length > 0) {
      console.log(`Operação ${tradeIndex + 1} tem ${trade.images.length} imagens`);
      
      trade.images.forEach((imageBase64, imgIndex) => {
        imageCount++;
        console.log(`Processando imagem ${imageCount}:`, imageBase64.substring(0, 100) + '...');
        
        try {
          // Detectar formato
          let format = 'JPEG';
          if (imageBase64.includes('data:image/png')) {
            format = 'PNG';
          } else if (imageBase64.includes('data:image/gif')) {
            format = 'GIF';
          }
          
          // Extrair dados Base64
          const base64Data = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
          
          console.log('Formato detectado:', format);
          console.log('Dados Base64 (primeiros 50 chars):', base64Data.substring(0, 50));
          
          // Adicionar texto informativo
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(12);
          pdf.text(`Imagem ${imageCount} - Operação ${tradeIndex + 1}`, 20, yPosition);
          yPosition += 10;
          
          pdf.setFontSize(10);
          pdf.text(`Data: ${trade.date} | Resultado: ${trade.result}`, 20, yPosition);
          yPosition += 15;
          
          // Tentar adicionar a imagem
          pdf.addImage(base64Data, format, 20, yPosition, 100, 75);
          console.log('✅ Imagem adicionada com sucesso!');
          
          yPosition += 85;
          
          // Nova página se necessário
          if (yPosition > 250) {
            pdf.addPage();
            yPosition = 20;
          }
          
        } catch (error) {
          console.error('❌ Erro ao adicionar imagem:', error);
          
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(10);
          pdf.text(`ERRO: ${error}`, 20, yPosition);
          yPosition += 20;
        }
      });
    }
  });

  if (imageCount === 0) {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(14);
    pdf.text('Nenhuma imagem encontrada nas operações', 20, yPosition);
  }

  // Download
  const fileName = `teste-imagens-${new Date().toISOString().split('T')[0]}.pdf`;
  pdf.save(fileName);
  console.log('PDF salvo como:', fileName);
};

// Função principal corrigida
export const generatePDF = async (trades: TradeData[]): Promise<void> => {
  if (trades.length === 0) {
    throw new Error('Nenhum dado para exportar');
  }

  console.log('=== GERAÇÃO DE PDF COMPLETA ===');
  console.log('Operações:', trades.length);
  
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  let yPosition = 20;

  // Título
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  pdf.text('Diário do Trader - Relatório de Operações', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 15;

  // Data de geração
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 20;

  // Resumo estatístico
  const totalTrades = trades.length;
  const totalGains = trades.filter(t => t.result === 'ganho').length;
  const totalLosses = trades.filter(t => t.result === 'perda').length;
  const totalNeutral = trades.filter(t => t.result === 'neutro').length;
  const winRate = totalTrades > 0 ? ((totalGains / totalTrades) * 100).toFixed(1) : '0';

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.text('Resumo Estatístico', 20, yPosition);
  yPosition += 10;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.text(`Total de Operações: ${totalTrades}`, 20, yPosition);
  yPosition += 6;
  pdf.text(`Ganhos: ${totalGains}`, 20, yPosition);
  yPosition += 6;
  pdf.text(`Perdas: ${totalLosses}`, 20, yPosition);
  yPosition += 6;
  pdf.text(`Neutras: ${totalNeutral}`, 20, yPosition);
  yPosition += 6;
  pdf.text(`Taxa de Acerto: ${winRate}%`, 20, yPosition);
  yPosition += 20;

  // Coletar todas as imagens
  const allImages: Array<{ trade: TradeData; imageIndex: number; imageBase64: string }> = [];
  
  trades.forEach((trade, index) => {
    if (trade.images && trade.images.length > 0) {
      trade.images.forEach((imageBase64, imgIndex) => {
        allImages.push({
          trade,
          imageIndex: imgIndex,
          imageBase64
        });
      });
    }
  });

  console.log('Total de imagens encontradas:', allImages.length);

  // Operações detalhadas
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.text('Operações Detalhadas', 20, yPosition);
  yPosition += 10;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);

  trades.forEach((trade, index) => {
    if (yPosition > pageHeight - 40) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    pdf.text(`Operação ${index + 1}`, 20, yPosition);
    yPosition += 6;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.text(`Data: ${trade.date} às ${trade.time}`, 20, yPosition);
    yPosition += 5;
    pdf.text(`Emoções antes: ${trade.emotionsBefore.join(', ')}`, 20, yPosition);
    yPosition += 5;
    pdf.text(`Emoções depois: ${trade.emotionsAfter.join(', ')}`, 20, yPosition);
    yPosition += 5;
    pdf.text(`Resultado: ${trade.result}`, 20, yPosition);
    yPosition += 5;

    if (trade.notes && trade.notes.trim()) {
      const notes = trade.notes.length > 100 ? trade.notes.substring(0, 100) + '...' : trade.notes;
      pdf.text(`Notas: ${notes}`, 20, yPosition);
      yPosition += 5;
    }

    if (trade.images && trade.images.length > 0) {
      pdf.text(`Imagens anexadas: ${trade.images.length} (ver seção de prints)`, 20, yPosition);
      yPosition += 5;
    }

    yPosition += 8;
    pdf.setDrawColor(200, 200, 200);
    pdf.line(20, yPosition, pageWidth - 20, yPosition);
    yPosition += 5;
  });

  // Seção de prints dos gráficos
  if (allImages.length > 0) {
    console.log('Criando seção de prints dos gráficos...');
    
    if (yPosition > pageHeight - 50) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(16);
    pdf.text('Prints dos Gráficos', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 15;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.text('Esta seção contém todos os prints dos gráficos anexados às operações.', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 20;

    allImages.forEach(({ trade, imageIndex, imageBase64 }, globalIndex) => {
      console.log(`Processando imagem ${globalIndex + 1}/${allImages.length}`);
      
      if (yPosition > pageHeight - 100) {
        pdf.addPage();
        yPosition = 20;
      }

      // Cabeçalho da imagem
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(12);
      pdf.text(`Print ${globalIndex + 1} - Operação ${trades.indexOf(trade) + 1}`, 20, yPosition);
      yPosition += 8;

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      pdf.text(`Data: ${trade.date} às ${trade.time} | Resultado: ${trade.result}`, 20, yPosition);
      yPosition += 10;

      try {
        // Detectar formato da imagem
        let imageFormat = 'JPEG';
        if (imageBase64.includes('data:image/png')) {
          imageFormat = 'PNG';
        } else if (imageBase64.includes('data:image/gif')) {
          imageFormat = 'GIF';
        } else if (imageBase64.includes('data:image/webp')) {
          imageFormat = 'WEBP';
        }

        // Extrair dados Base64
        const base64Data = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
        
        console.log('Formato:', imageFormat);
        console.log('Dados Base64 (primeiros 50 chars):', base64Data.substring(0, 50));

        // Adicionar imagem ao PDF
        const maxWidth = 170;
        const maxHeight = 120;

        pdf.addImage(base64Data, imageFormat, 20, yPosition, maxWidth, maxHeight);
        console.log('✅ Imagem adicionada com sucesso!');

        yPosition += maxHeight + 15;

        // Linha separadora
        if (globalIndex < allImages.length - 1) {
          pdf.setDrawColor(200, 200, 200);
          pdf.line(20, yPosition, pageWidth - 20, yPosition);
          yPosition += 10;
        }

      } catch (error) {
        console.error('❌ Erro ao adicionar imagem:', error);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(10);
        pdf.text(`Erro ao carregar print ${globalIndex + 1}: ${error}`, 20, yPosition);
        yPosition += 15;
      }
    });
  } else {
    console.log('Nenhuma imagem encontrada para incluir no PDF');
  }

  // Rodapé
  const totalPages = (pdf as any).internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.text(`Página ${i} de ${totalPages}`, pageWidth / 2, pageHeight - 10, { align: 'center' });
    pdf.text('Diário do Trader - Relatório Gerado Automaticamente', pageWidth / 2, pageHeight - 5, { align: 'center' });
  }

  // Download do PDF
  const fileName = `diario-trader-${new Date().toISOString().split('T')[0]}.pdf`;
  pdf.save(fileName);
  console.log('PDF salvo como:', fileName);
};

export const downloadPDF = async (trades: TradeData[]): Promise<void> => {
  try {
    await generatePDF(trades);
  } catch (error) {
    throw new Error('Erro ao gerar PDF: ' + (error as Error).message);
  }
};
