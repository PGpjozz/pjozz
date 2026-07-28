import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

import { PdfBrandFooter, PdfBrandHeader } from "@/components/brand/pdf-brand-header";
import type { ProposalContent } from "@/lib/ai/types";
import { PDF, pdfMoney } from "@/lib/pdf/pdf-theme";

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
    fontSize: 11,
    color: PDF.muted,
    marginBottom: 4,
  },
  forLine: {
    fontSize: 10,
    marginBottom: 16,
    color: PDF.ink,
  },
  forLabel: {
    color: PDF.muted,
  },
  section: { marginBottom: 16 },
  h2Row: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  h2Bar: {
    width: 3,
    height: 12,
    backgroundColor: PDF.accent,
    borderRadius: 2,
    marginRight: 8,
  },
  h2: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: PDF.accentDark,
  },
  body: { fontSize: 10, lineHeight: 1.55, color: PDF.ink },
  card: {
    marginBottom: 10,
    borderWidth: 1,
    borderColor: PDF.line,
    borderRadius: 8,
    overflow: "hidden",
  },
  cardHead: {
    backgroundColor: PDF.accentDark,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTier: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#ffffff",
  },
  cardPrice: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#ffffff",
  },
  cardBody: {
    padding: 14,
    backgroundColor: PDF.paperSoft,
  },
  feature: {
    flexDirection: "row",
    marginBottom: 4,
  },
  featureMark: {
    width: 12,
    fontSize: 9,
    color: PDF.accent,
    fontFamily: "Helvetica-Bold",
  },
  featureText: {
    flex: 1,
    fontSize: 9,
    color: PDF.ink,
    lineHeight: 1.4,
  },
  noteBox: {
    marginTop: 8,
    padding: 12,
    backgroundColor: PDF.accentWash,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: PDF.accentSoft,
  },
  legal: {
    marginTop: 18,
    fontSize: 8,
    color: PDF.soft,
    lineHeight: 1.45,
  },
});

/** Commercial quote PDF — pricing-focused companion to the full proposal. */
export function QuotePdfDocument({
  content,
  companyName,
}: {
  content: ProposalContent;
  companyName?: string | null;
}) {
  return (
    <Document title={`Quote — ${content.title}`} author="Pjozz Technologies" subject="Quotation">
      <Page size="A4" style={s.page}>
        <PdfBrandHeader docLabel="Quotation" docSub="Valid 30 days" />
        <Text style={s.title}>Quotation</Text>
        <Text style={s.subtitle}>{content.title}</Text>
        {companyName ? (
          <Text style={s.forLine}>
            <Text style={s.forLabel}>Prepared for · </Text>
            {companyName}
          </Text>
        ) : (
          <View style={{ marginBottom: 12 }} />
        )}

        <View style={s.section}>
          <View style={s.h2Row}>
            <View style={s.h2Bar} />
            <Text style={s.h2}>Summary</Text>
          </View>
          <Text style={s.body}>{content.executiveSummary}</Text>
        </View>

        <View style={s.section}>
          <View style={s.h2Row}>
            <View style={s.h2Bar} />
            <Text style={s.h2}>Investment options (ZAR)</Text>
          </View>
          {content.investmentOptions.map((o, i) => (
            <View key={i} style={s.card} wrap={false}>
              <View style={s.cardHead}>
                <Text style={s.cardTier}>{o.tier}</Text>
                <Text style={s.cardPrice}>{pdfMoney(o.price, "ZAR")}</Text>
              </View>
              <View style={s.cardBody}>
                <Text style={[s.body, { marginBottom: 8 }]}>{o.description}</Text>
                {o.features.map((f, j) => (
                  <View key={j} style={s.feature}>
                    <Text style={s.featureMark}>✓</Text>
                    <Text style={s.featureText}>{f}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        <View style={s.section}>
          <View style={s.h2Row}>
            <View style={s.h2Bar} />
            <Text style={s.h2}>Next steps</Text>
          </View>
          <View style={s.noteBox}>
            <Text style={s.body}>{content.nextSteps}</Text>
          </View>
        </View>

        <Text style={s.legal}>
          This quotation is indicative and subject to a signed proposal / statement of work. Valid for 30 days unless
          otherwise stated. Prices in South African Rand (ZAR), VAT exclusive unless noted.
        </Text>

        <PdfBrandFooter />
      </Page>
    </Document>
  );
}
