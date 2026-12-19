import { AppCard } from "@/components/sections/app-card/app-card";
import { FscQuiz } from "@/components/tools/fsc-quiz";
import styles from "@/components/tools/fsc-quiz.module.css";
import { ToolPage, toolMetadata, toolStore } from "@/components/tools/tool-page";
import { quizCard } from "@/content/app-cards";
import { fscGuideUrl, fscQuestions, isTrueFalse } from "@/content/fsc";
import { fscPractice as tool } from "@/content/tools";

export const metadata = toolMetadata(tool);

const sampleIds = ["r7", "h4", "r14", "h13", "k2", "s10", "b1", "b3", "c1", "c4", "o4", "h17"];

/** A dozen questions with their answers in plain HTML, for people who want to
    read rather than tap, and for search engines and AI answers. */
function Samples() {
  return (
    <section className={styles.samples} aria-labelledby="fsc-samples">
      <h2 id="fsc-samples">Sample FSC questions and answers</h2>
      <ol>
        {sampleIds.map((id) => {
          const q = fscQuestions.find((x) => x.id === id)!;
          return (
            <li key={id}>
              <p>{isTrueFalse(q) ? `True or false: ${q.q}` : q.q}</p>
              <p><b>{isTrueFalse(q) ? (q.right ? "True" : "False") : q.right}.</b> {q.why}</p>
            </li>
          );
        })}
      </ol>
      <p>We wrote every question from the <a href={fscGuideUrl}>California DOJ study guide (PDF)</a>. Read it before your real test. Not affiliated with the DOJ, and not legal advice.</p>
    </section>
  );
}

export default function Page() {
  return (
    <ToolPage tool={tool} table={<Samples />}>
      <FscQuiz appCard={<AppCard content={quizCard} placement="tool_result_card" section="tool_result_card" {...toolStore(tool)} />} />
    </ToolPage>
  );
}
