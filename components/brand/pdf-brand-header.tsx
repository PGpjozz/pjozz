import { Image, StyleSheet, Text, View } from "@react-pdf/renderer";

import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";
import { brandLogoDataUri } from "@/lib/brand-server";
import { PDF } from "@/lib/pdf/pdf-theme";
import { getSiteUrl, siteEmail, sitePhoneDisplay } from "@/lib/site-config";

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 22,
  },
  accentBar: {
    height: 4,
    backgroundColor: PDF.accent,
    marginBottom: 18,
    borderRadius: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: PDF.line,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    flexGrow: 1,
    flexShrink: 1,
    paddingRight: 12,
  },
  logoFrame: {
    width: 56,
    height: 56,
    borderRadius: 8,
    overflow: "hidden",
    marginRight: 12,
    backgroundColor: PDF.paperSoft,
    borderWidth: 1,
    borderColor: PDF.line,
  },
  logo: {
    width: 56,
    height: 56,
    objectFit: "contain",
  },
  textCol: {
    flexDirection: "column",
    justifyContent: "center",
    flexGrow: 1,
    flexShrink: 1,
  },
  brand: {
    fontSize: 13,
    fontFamily: "Helvetica-Bold",
    color: PDF.ink,
    marginBottom: 3,
  },
  tagline: {
    fontSize: 8,
    color: PDF.muted,
    letterSpacing: 0.3,
  },
  metaCol: {
    alignItems: "flex-end",
    maxWidth: 160,
  },
  docLabel: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: PDF.accentDark,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  docSub: {
    fontSize: 8,
    color: PDF.muted,
    textAlign: "right",
  },
  footer: {
    position: "absolute",
    left: 40,
    right: 40,
    bottom: 28,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: PDF.line,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  footerLeft: {
    flexGrow: 1,
    paddingRight: 12,
  },
  footerBrand: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: PDF.ink,
    marginBottom: 2,
  },
  footerMeta: {
    fontSize: 7,
    color: PDF.soft,
    lineHeight: 1.4,
  },
  pageNum: {
    fontSize: 7,
    color: PDF.soft,
  },
});

type HeaderProps = {
  /** Document type shown on the right, e.g. "Proposal", "Tax Invoice". */
  docLabel?: string;
  /** Optional second line under the label (invoice #, client, date). */
  docSub?: string;
};

/** Shared PDF letterhead with Pjozz logo + accent bar. */
export function PdfBrandHeader({ docLabel, docSub }: HeaderProps) {
  return (
    <View style={styles.wrap} fixed={false}>
      <View style={styles.accentBar} />
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.logoFrame}>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt prop */}
            <Image src={brandLogoDataUri()} style={styles.logo} />
          </View>
          <View style={styles.textCol}>
            <Text style={styles.brand}>{BRAND_NAME}</Text>
            <Text style={styles.tagline}>{BRAND_TAGLINE}</Text>
          </View>
        </View>
        {docLabel ? (
          <View style={styles.metaCol}>
            <Text style={styles.docLabel}>{docLabel}</Text>
            {docSub ? <Text style={styles.docSub}>{docSub}</Text> : null}
          </View>
        ) : null}
      </View>
    </View>
  );
}

/** Fixed footer with contact + page number. */
export function PdfBrandFooter() {
  const email = siteEmail();
  const phone = sitePhoneDisplay();
  const site = getSiteUrl().replace(/^https?:\/\//, "");

  return (
    <View style={styles.footer} fixed>
      <View style={styles.footerLeft}>
        <Text style={styles.footerBrand}>{BRAND_NAME}</Text>
        <Text style={styles.footerMeta}>
          {email} · {phone} · {site}
          {"\n"}
          Johannesburg & Soweto · Smart systems · Real results
        </Text>
      </View>
      <Text
        style={styles.pageNum}
        render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
      />
    </View>
  );
}
