import { Html, Head, Preview, Body, Container, Section, Text, Heading, Button, Hr } from "@react-email/components";

export default function ClaimApprovedEmail({ claimantName = "User", itemTitle = "Item", note = "" }) {
  return (
    <Html>
      <Head />
      <Preview>Your claim for {itemTitle} was approved!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Claim Approved</Heading>
          <Text style={text}>Hi {claimantName},</Text>
          <Text style={text}>Your claim for the item <strong>{itemTitle}</strong> has been approved by the admin!</Text>
          {note && (
            <div style={noteBlock}>
              <Text style={{ ...text, margin: 0, fontWeight: "bold" }}>Admin Note:</Text>
              <Text style={{ ...text, margin: 0 }}>{note}</Text>
            </div>
          )}
          <Text style={text}>Please log in to your account to get the necessary details to retrieve it.</Text>
          <Section style={btnContainer}>
             <Button style={btn} href={process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}>View Claim Details</Button>
          </Section>
          <Hr style={hr} />
          <Text style={footer}>RetrieveIt Lost & Found System</Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = { backgroundColor: "#f6f9fc", fontFamily: "sans-serif" };
const container = { backgroundColor: "#ffffff", padding: "40px", borderRadius: "8px", margin: "40px auto", maxWidth: "600px" };
const h1 = { color: "#16A34A", fontSize: "24px", fontWeight: "bold", textAlign: "center" as const };
const text = { color: "#333", fontSize: "16px", lineHeight: "24px" };
const noteBlock = { backgroundColor: "#f0fdf4", padding: "12px", borderRadius: "4px", margin: "16px 0", borderLeft: "4px solid #16A34A" };
const btnContainer = { textAlign: "center" as const, marginTop: "20px" };
const btn = { backgroundColor: "#16A34A", color: "#fff", padding: "12px 24px", borderRadius: "4px", textDecoration: "none", display: "inline-block" };
const hr = { borderColor: "#e6ebf1", margin: "20px 0" };
const footer = { color: "#8898aa", fontSize: "12px", textAlign: "center" as const };
