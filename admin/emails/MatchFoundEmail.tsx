import { Html, Head, Preview, Body, Container, Section, Text, Heading, Button, Hr } from "@react-email/components";

export default function MatchFoundEmail({ userName = "User", itemTitle = "Item", matchTitle = "Possible Match" }) {
  return (
    <Html>
      <Head />
      <Preview>We found a possible match for {itemTitle}!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Possible Match Found! 🔍</Heading>
          <Text style={text}>Hi {userName},</Text>
          <Text style={text}>Great news! Our smart matching algorithm found a potential match for your item <strong>{itemTitle}</strong>.</Text>
          <Text style={text}>We found a very similar item: <strong>{matchTitle}</strong>.</Text>
          <Text style={text}>Please log in to the app to review this match and see if it's yours!</Text>
          <Section style={btnContainer}>
             <Button style={btn} href={process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}>Review Match</Button>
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
const h1 = { color: "#0C449F", fontSize: "24px", fontWeight: "bold", textAlign: "center" as const };
const text = { color: "#333", fontSize: "16px", lineHeight: "24px" };
const btnContainer = { textAlign: "center" as const, marginTop: "20px" };
const btn = { backgroundColor: "#0C449F", color: "#fff", padding: "12px 24px", borderRadius: "4px", textDecoration: "none", display: "inline-block" };
const hr = { borderColor: "#e6ebf1", margin: "20px 0" };
const footer = { color: "#8898aa", fontSize: "12px", textAlign: "center" as const };
