import { Html, Head, Preview, Body, Container, Section, Text, Heading, Button, Hr } from "@react-email/components";

export default function ItemRejectedEmail({ userName = "User", itemTitle = "Item", note = "" }) {
  return (
    <Html>
      <Head />
      <Preview>Update regarding your item report for {itemTitle}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Item Report Update</Heading>
          <Text style={text}>Hi {userName},</Text>
          <Text style={text}>We reviewed your report for the item <strong>{itemTitle}</strong>. Unfortunately, it cannot be approved and listed at this time.</Text>
          {note && (
            <div style={noteBlock}>
              <Text style={{ ...text, margin: 0, fontWeight: "bold" }}>Admin Note:</Text>
              <Text style={{ ...text, margin: 0 }}>{note}</Text>
            </div>
          )}
          <Text style={text}>If you believe this is an error, please reach out to our team or try submitting the item again with more details.</Text>
          <Section style={btnContainer}>
             <Button style={btn} href={process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}>Go to Dashboard</Button>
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
const h1 = { color: "#DC2626", fontSize: "24px", fontWeight: "bold", textAlign: "center" as const };
const text = { color: "#333", fontSize: "16px", lineHeight: "24px" };
const noteBlock = { backgroundColor: "#fef2f2", padding: "12px", borderRadius: "4px", margin: "16px 0", borderLeft: "4px solid #DC2626" };
const btnContainer = { textAlign: "center" as const, marginTop: "20px" };
const btn = { backgroundColor: "#0C449F", color: "#fff", padding: "12px 24px", borderRadius: "4px", textDecoration: "none", display: "inline-block" };
const hr = { borderColor: "#e6ebf1", margin: "20px 0" };
const footer = { color: "#8898aa", fontSize: "12px", textAlign: "center" as const };
