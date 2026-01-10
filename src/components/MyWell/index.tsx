import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Container, Title, Text, GradientText } from "../Greeting/styles"

const MyWell = () => (
  <Container>
    <motion.div
      initial="offscreen"
      animate="onscreen"
      variants={{
        offscreen: { opacity: 0, x: -50 },
        onscreen: { opacity: 1, x: 0 },
      }}
      transition={{ duration: 0.6 }}
      viewport={{ amount: 0.8 }}
    >
      <Title>My Well Ministry</Title>
      <Text>
        At My Well, I worked as a full-stack engineer on a nonprofit fintech
        platform used for digital giving and financial services. I was part of
        the team responsible for a major platform rewrite from Reason (OCaml) to
        Node.js, TypeScript, and React Native. My work spanned backend services,
        web apps, and the React Native mobile app, including Apple Pay
        integration, biometric login, and large-scale frontend migrations
        focused on performance and maintainability.
      </Text>
      <Link className="link" to="https://www.mywell.org/" target="_blank">
        <GradientText>My Well</GradientText>
      </Link>
      <div className="tech-icon-container">
        <div className="tech-icons">React Native</div>
        <div className="tech-icons">React</div>
        <div className="tech-icons">Typescript</div>
        <div className="tech-icons">GraphQL</div>
        <div className="tech-icons">Next JS</div>
      </div>
    </motion.div>
  </Container>
)
export default MyWell
