import { Html, Head, Preview, Body, Container, Section, Text, Heading, Button, Hr } from "@react-email/components";

export default function ClaimReceivedEmail({ claimantName = "Someone", itemTitle = "Your Item", itemName = "Item" }) {
  return (
    <Html>
      <Head />
      <Preview>A new claim has been submitted for {itemTitle}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>RetrieveIt</Heading>
          <Text style={text}>Hello,</Text>
          <Text style={text}>Good news! <strong>{claimantName}</strong> has just submitted a claim for your item: <strong>{itemTitle}</strong>.</Text>
          <Text style={text}>Please log in to the app to review the claim details and decide if it's a match.</Text>
          <Section style={btnContainer}>
             <Button style={btn} href={process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}>Review Claim</Button>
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
const h1 = { color: "#0E1732", fontSize: "24px", fontWeight: "bold", textAlign: "center" as const };
const text = { color: "#333", fontSize: "16px", lineHeight: "24px" };
const btnContainer = { textAlign: "center" as const, marginTop: "20px" };
const btn = { backgroundColor: "#0C449F", color: "#fff", padding: "12px 24px", borderRadius: "4px", textDecoration: "none", display: "inline-block" };
const hr = { borderColor: "#e6ebf1", margin: "20px 0" };
const footer = { color: "#8898aa", fontSize: "12px", textAlign: "center" as const };
