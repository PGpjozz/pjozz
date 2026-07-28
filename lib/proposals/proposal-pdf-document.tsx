import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";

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
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    color: PDF.ink,
    marginBottom: 6,
    lineHeight: 1.25,
  },
  intro: {
    fontSize: 9,
    color: PDF.muted,
    marginBottom: 18,
  },
  section: {
    marginBottom: 14,
  },
  h2Row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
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
    letterSpacing: 0.2,
  },
  body: {
    fontSize: 10,
    lineHeight: 1.55,
    color: PDF.ink,
  },
  deliverable: {
    flexDirection: "row",
    marginBottom: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: PDF.paperSoft,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: PDF.line,
  },
  deliverableIndex: {
    width: 16,
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: PDF.accent,
    marginTop: 1,
  },
  deliverableBody: {
    flex: 1,
  },
  deliverableTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    marginBottom: 2,
  },
  timelineRow: {
    flexDirection: "row",
    marginBottom: 8,
    paddingLeft: 4,
  },
  timelineDotCol: {
    width: 14,
    alignItems: "center",
    paddingTop: 2,
  },
  timelineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: PDF.accent,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: PDF.line,
  },
  timelinePhase: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    marginBottom: 2,
  },
  timelineDur: {
    fontSize: 8,
    color: PDF.accentDark,
    marginBottom: 2,
  },
  investGrid: {
    gap: 8,
  },
  investCard: {
    padding: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: PDF.line,
    backgroundColor: PDF.accentWash,
    marginBottom: 8,
  },
  investTier: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: PDF.accentDark,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  investPrice: {
    fontSize: 16,
    fontFamily: "Helvetica-Bold",
    color: PDF.ink,
    marginBottom: 4,
  },
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={s.section} wrap={false}>
      <View style={s.h2Row}>
        <View style={s.h2Bar} />
        <Text style={s.h2}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

export function ProposalPdfDocument({ content }: { content: ProposalContent }) {
  return (
    <Document title={content.title} author="Pjozz Technologies" subject="Business proposal">
      <Page size="A4" style={s.page}>
        <PdfBrandHeader docLabel="Proposal" docSub="Confidential" />
        <Text style={s.title}>{content.title}</Text>
        <Text style={s.intro}>Prepared by Pjozz Technologies · Values in South African Rand (ZAR)</Text>

        <Section title="Executive summary">
          <Text style={s.body}>{content.executiveSummary}</Text>
        </Section>

        <Section title="The challenge">
          <Text style={s.body}>{content.problemStatement}</Text>
        </Section>

        <Section title="Our approach">
          <Text style={s.body}>{content.proposedSolution}</Text>
        </Section>

        <Section title="Deliverables">
          {content.deliverables.map((d, i) => (
            <View key={i} style={s.deliverable} wrap={false}>
              <Text style={s.deliverableIndex}>{String(i + 1).padStart(2, "0")}</Text>
              <View style={s.deliverableBody}>
                <Text style={s.deliverableTitle}>{d.item}</Text>
                <Text style={s.body}>{d.description}</Text>
              </View>
            </View>
          ))}
        </Section>

        <Section title="Timeline">
          {content.timeline.map((t, i) => (
            <View key={i} style={s.timelineRow} wrap={false}>
              <View style={s.timelineDotCol}>
                <View style={s.timelineDot} />
              </View>
              <View style={s.timelineContent}>
                <Text style={s.timelinePhase}>{t.phase}</Text>
                <Text style={s.timelineDur}>{t.duration}</Text>
                <Text style={s.body}>{t.description}</Text>
              </View>
            </View>
          ))}
        </Section>

        <Section title="Investment options">
          <View style={s.investGrid}>
            {content.investmentOptions.map((o, i) => (
              <View key={i} style={s.investCard} wrap={false}>
                <Text style={s.investTier}>{o.tier}</Text>
                <Text style={s.investPrice}>{pdfMoney(o.price, "ZAR")}</Text>
                <Text style={s.body}>{o.description}</Text>
              </View>
            ))}
          </View>
        </Section>

        <Section title="Why Pjozz">
          <Text style={s.body}>{content.whyPjozz}</Text>
        </Section>

        <Section title="Next steps">
          <Text style={s.body}>{content.nextSteps}</Text>
        </Section>

        <PdfBrandFooter />
      </Page>
    </Document>
  );
}
