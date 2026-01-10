import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Container, Title, Text, GradientText } from "../Greeting/styles"

const Tabbi = () => (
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
      <Title>React Native Application</Title>
      <Text>
        I’m a full-stack engineer and VP of Engineering at Tabbi, where I lead
        the development of a real-time mobile payments platform for bars and
        restaurants. I architect and build across the stack — from React Native
        mobile apps to cloud-native backend systems on AWS using Node.js,
        GraphQL, and serverless infrastructure. My work centers on payments
        orchestration, POS integrations, mobile checkout, and high-reliability
        transaction systems.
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
export default Tabbi
