import { Html, Head, Preview, Body, Container, Section, Text, Heading, Button, Hr } from "@react-email/components";

export default function ItemApprovedEmail({ userName = "User", itemTitle = "Item" }) {
  return (
    <Html>
      <Head />
      <Preview>Your item report for {itemTitle} is now live!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Item Approved</Heading>
          <Text style={text}>Hi {userName},</Text>
          <Text style={text}>Good news! Your report for <strong>{itemTitle}</strong> has been reviewed and approved by the admin team.</Text>
          <Text style={text}>It is now visible to the community. We will notify you immediately if someone submits a claim or if we find a potential match.</Text>
          <Section style={btnContainer}>
             <Button style={btn} href={process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}>View My Item</Button>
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
const btnContainer = { textAlign: "center" as const, marginTop: "20px" };
const btn = { backgroundColor: "#0C449F", color: "#fff", padding: "12px 24px", borderRadius: "4px", textDecoration: "none", display: "inline-block" };
const hr = { borderColor: "#e6ebf1", margin: "20px 0" };
const footer = { color: "#8898aa", fontSize: "12px", textAlign: "center" as const };
