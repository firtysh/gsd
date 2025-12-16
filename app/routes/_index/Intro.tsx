import { Button } from "@mantine/core";
import { motion } from "framer-motion";

import ThemeToggleButton from "~/components/ThemeToggleButton";
import classes from "~/styles/Background.module.css";

export default function Intro() {
  const text1 = "hi there,";

  return (
    <div
      className={`relative flex h-screen w-screen items-center justify-center overflow-hidden ${classes.dotted_gradient}`}
    >
      <div className="absolute right-4 top-4">
        <ThemeToggleButton />
      </div>
      <div
        className={
          "flex aspect-square w-1/2 min-w-48 max-w-screen-md flex-col items-center justify-center gap-2 rounded-full bg-green-400 bg-gradient-to-tr from-red-400 to-blue-600"
        }
      >
        <div>
          {text1.split("").map((letter, i) => (
            <motion.span
              style={{
                display: "inline-block",
                whiteSpace: "pre",
              }}
              key={"letter" + i + letter}
              className="font-mono font-extrabold md:text-4xl"
              initial={{
                opacity: 0,
                scale: 0,
                transform: "translateY(100%)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                transform: "translateY(0px)",
              }}
              transition={{ ease: "easeOut", duration: 0.5, delay: 0.05 * i }}
            >
              {letter}
            </motion.span>
          ))}
        </div>
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{ ease: "easeInOut", duration: 1 }}
        >
          <Button type="submit" variant="white" className="font-mono">
            The creator welcomes you
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
