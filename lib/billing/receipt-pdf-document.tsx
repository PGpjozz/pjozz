import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

import { PdfBrandFooter, PdfBrandHeader } from "@/components/brand/pdf-brand-header";
import { BRAND_NAME } from "@/lib/brand";
import { PDF, pdfDateTime, pdfMoney } from "@/lib/pdf/pdf-theme";

const s = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingHorizontal: 40,
    paddingBottom: 72,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: PDF.ink,
    backgroundColor: PDF.paper,
  },
  title: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    color: PDF.ink,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 10,
    color: PDF.muted,
    marginBottom: 20,
  },
  hero: {
    backgroundColor: PDF.successSoft,
    borderWidth: 1,
    borderColor: "#a7f3d0",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    alignItems: "center",
  },
  heroLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: PDF.success,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  amount: {
    fontSize: 28,
    fontFamily: "Helvetica-Bold",
    color: PDF.success,
    marginBottom: 6,
  },
  heroMeta: {
    fontSize: 9,
    color: PDF.muted,
  },
  grid: {
    flexDirection: "row",
    marginBottom: 16,
  },
  cell: {
    flex: 1,
    padding: 12,
    backgroundColor: PDF.paperSoft,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: PDF.line,
    marginRight: 8,
  },
  cellLast: {
    flex: 1,
    padding: 12,
    backgroundColor: PDF.paperSoft,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: PDF.line,
    marginRight: 0,
  },
  cellLabel: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: PDF.soft,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  cellValue: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: PDF.ink,
    lineHeight: 1.35,
  },
  notes: {
    padding: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: PDF.line,
    backgroundColor: PDF.paperSoft,
    marginBottom: 12,
  },
  notesTitle: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: PDF.muted,
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  notesBody: { fontSize: 9, color: PDF.ink, lineHeight: 1.45 },
  thanks: {
    marginTop: 8,
    fontSize: 10,
    color: PDF.muted,
    textAlign: "center",
    lineHeight: 1.5,
  },
});

export type ReceiptPdfData = {
  receiptNumber: string;
  invoiceNumber: string;
  companyName: string;
  companyEmail: string | null;
  amount: number;
  currency: string;
  paidAt: string;
  paymentMethod: string | null;
  notes: string | null;
};

export function ReceiptPdfDocument({ data }: { data: ReceiptPdfData }) {
  return (
    <Document title={data.receiptNumber} author="Pjozz Technologies" subject="Payment receipt">
      <Page size="A4" style={s.page}>
        <PdfBrandHeader docLabel="Receipt" docSub={data.receiptNumber} />

        <Text style={s.title}>Payment receipt</Text>
        <Text style={s.subtitle}>Thank you — payment recorded successfully</Text>

        <View style={s.hero}>
          <Text style={s.heroLabel}>Amount received</Text>
          <Text style={s.amount}>{pdfMoney(data.amount, data.currency)}</Text>
          <Text style={s.heroMeta}>{pdfDateTime(data.paidAt)}</Text>
        </View>

        <View style={s.grid}>
          <View style={s.cell}>
            <Text style={s.cellLabel}>Received from</Text>
            <Text style={s.cellValue}>{data.companyName}</Text>
            {data.companyEmail ? (
              <Text style={[s.cellValue, { fontFamily: "Helvetica", fontSize: 8, color: PDF.muted, marginTop: 4 }]}>
                {data.companyEmail}
              </Text>
            ) : null}
          </View>
          <View style={s.cellLast}>
            <Text style={s.cellLabel}>Invoice</Text>
            <Text style={s.cellValue}>{data.invoiceNumber}</Text>
          </View>
        </View>

        <View style={s.grid}>
          <View style={s.cell}>
            <Text style={s.cellLabel}>Receipt number</Text>
            <Text style={s.cellValue}>{data.receiptNumber}</Text>
          </View>
          <View style={s.cellLast}>
            <Text style={s.cellLabel}>Payment method</Text>
            <Text style={s.cellValue}>{data.paymentMethod || "—"}</Text>
          </View>
        </View>

        {data.notes ? (
          <View style={s.notes}>
            <Text style={s.notesTitle}>Notes</Text>
            <Text style={s.notesBody}>{data.notes}</Text>
          </View>
        ) : null}

        <Text style={s.thanks}>
          This receipt confirms payment received by {BRAND_NAME} against the referenced invoice.
        </Text>

        <PdfBrandFooter />
      </Page>
    </Document>
  );
}
