import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

import { PdfBrandFooter, PdfBrandHeader } from "@/components/brand/pdf-brand-header";
import { BRAND_NAME } from "@/lib/brand";
import { PDF, pdfDate, pdfMoney } from "@/lib/pdf/pdf-theme";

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
  hero: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    color: PDF.ink,
    marginBottom: 4,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: PDF.accentWash,
    borderWidth: 1,
    borderColor: PDF.accentSoft,
    borderRadius: 999,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  badgeText: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: PDF.accentDark,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  metaBlock: {
    alignItems: "flex-end",
  },
  metaLabel: {
    fontSize: 7,
    color: PDF.soft,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  metaValue: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: PDF.ink,
    marginBottom: 8,
  },
  parties: {
    flexDirection: "row",
    marginBottom: 20,
  },
  partyCard: {
    flex: 1,
    padding: 12,
    backgroundColor: PDF.paperSoft,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: PDF.line,
    marginRight: 8,
  },
  partyCardLast: {
    flex: 1,
    padding: 12,
    backgroundColor: PDF.paperSoft,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: PDF.line,
    marginRight: 0,
  },
  partyLabel: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: PDF.accentDark,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  partyName: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    marginBottom: 3,
  },
  partyMeta: {
    fontSize: 8,
    color: PDF.muted,
    lineHeight: 1.4,
  },
  table: {
    marginBottom: 16,
  },
  th: {
    flexDirection: "row",
    backgroundColor: PDF.accentDark,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  thText: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: "#ffffff",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: PDF.line,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: PDF.line,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: PDF.paper,
  },
  rowAlt: {
    backgroundColor: PDF.paperSoft,
  },
  cellDesc: { flex: 3, fontSize: 9, color: PDF.ink, paddingRight: 8 },
  cellNum: { flex: 1, fontSize: 9, color: PDF.ink, textAlign: "right" },
  totalsWrap: {
    alignItems: "flex-end",
    marginBottom: 16,
  },
  totals: {
    width: 220,
    padding: 12,
    backgroundColor: PDF.accentWash,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: PDF.accentSoft,
  },
  totalLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  totalLabel: { fontSize: 9, color: PDF.muted },
  totalValue: { fontSize: 9, color: PDF.ink },
  grandLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: PDF.accentSoft,
  },
  grandLabel: { fontSize: 11, fontFamily: "Helvetica-Bold", color: PDF.ink },
  grandValue: { fontSize: 11, fontFamily: "Helvetica-Bold", color: PDF.accentDark },
  notes: {
    marginTop: 4,
    padding: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: PDF.line,
    backgroundColor: PDF.paperSoft,
  },
  notesTitle: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: PDF.muted,
    marginBottom: 4,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  notesBody: { fontSize: 9, color: PDF.ink, lineHeight: 1.45 },
});

export type InvoicePdfData = {
  invoiceNumber: string;
  status: string;
  currency: string;
  issuedAt: string | null;
  dueAt: string | null;
  companyName: string;
  companyEmail: string | null;
  notes: string | null;
  subtotal: number;
  vat: number;
  total: number;
  items: Array<{ description: string; quantity: number; unitPrice: number; amount: number }>;
};

export function InvoicePdfDocument({ data }: { data: InvoicePdfData }) {
  return (
    <Document title={data.invoiceNumber} author="Pjozz Technologies" subject="Tax invoice">
      <Page size="A4" style={s.page}>
        <PdfBrandHeader docLabel="Tax Invoice" docSub={data.invoiceNumber} />

        <View style={s.hero}>
          <View>
            <Text style={s.title}>Tax Invoice</Text>
            <View style={s.badge}>
              <Text style={s.badgeText}>{data.status}</Text>
            </View>
          </View>
          <View style={s.metaBlock}>
            <Text style={s.metaLabel}>Issued</Text>
            <Text style={s.metaValue}>{pdfDate(data.issuedAt)}</Text>
            <Text style={s.metaLabel}>Due</Text>
            <Text style={s.metaValue}>{pdfDate(data.dueAt)}</Text>
          </View>
        </View>

        <View style={s.parties}>
          <View style={s.partyCard}>
            <Text style={s.partyLabel}>From</Text>
            <Text style={s.partyName}>{BRAND_NAME}</Text>
            <Text style={s.partyMeta}>Johannesburg & Soweto{"\n"}South Africa</Text>
          </View>
          <View style={s.partyCardLast}>
            <Text style={s.partyLabel}>Bill to</Text>
            <Text style={s.partyName}>{data.companyName}</Text>
            {data.companyEmail ? <Text style={s.partyMeta}>{data.companyEmail}</Text> : null}
          </View>
        </View>

        <View style={s.table}>
          <View style={s.th}>
            <Text style={[s.thText, { flex: 3 }]}>Description</Text>
            <Text style={[s.thText, { flex: 1, textAlign: "right" }]}>Qty</Text>
            <Text style={[s.thText, { flex: 1, textAlign: "right" }]}>Unit</Text>
            <Text style={[s.thText, { flex: 1, textAlign: "right" }]}>Amount</Text>
          </View>
          {data.items.map((it, i) => (
            <View key={i} style={[s.row, i % 2 === 1 ? s.rowAlt : {}]} wrap={false}>
              <Text style={s.cellDesc}>{it.description}</Text>
              <Text style={s.cellNum}>{it.quantity}</Text>
              <Text style={s.cellNum}>{pdfMoney(it.unitPrice, data.currency)}</Text>
              <Text style={s.cellNum}>{pdfMoney(it.amount, data.currency)}</Text>
            </View>
          ))}
        </View>

        <View style={s.totalsWrap}>
          <View style={s.totals}>
            <View style={s.totalLine}>
              <Text style={s.totalLabel}>Subtotal</Text>
              <Text style={s.totalValue}>{pdfMoney(data.subtotal, data.currency)}</Text>
            </View>
            <View style={s.totalLine}>
              <Text style={s.totalLabel}>VAT</Text>
              <Text style={s.totalValue}>{pdfMoney(data.vat, data.currency)}</Text>
            </View>
            <View style={s.grandLine}>
              <Text style={s.grandLabel}>Total due</Text>
              <Text style={s.grandValue}>{pdfMoney(data.total, data.currency)}</Text>
            </View>
          </View>
        </View>

        {data.notes ? (
          <View style={s.notes}>
            <Text style={s.notesTitle}>Notes</Text>
            <Text style={s.notesBody}>{data.notes}</Text>
          </View>
        ) : null}

        <PdfBrandFooter />
      </Page>
    </Document>
  );
}
