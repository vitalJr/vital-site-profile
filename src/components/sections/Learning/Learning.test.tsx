import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { learning, type Course } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import pt from "@/i18n/dictionaries/pt";
import Learning from "./Learning";

const AI_CODER_TITLE = "AI Coder: Complete Claude Code & Coding Agents Course";
const TOPICS_IN_ORDER = [
  "Node.js",
  "TypeScript",
  "OpenAI API",
  "Function Calling",
  "LangChain",
  "RAG",
  "Embeddings",
  "Pinecone",
  "ChromaDB",
  "Hugging Face",
  "Docker",
];
const GENAI_NODEJS_TITLE = "Generative AI for NodeJs: OpenAI, LangChain - TypeScript";

const englishSkillTexts = [
  "AI agent-assisted development with Claude Code",
  "Subagent orchestration and parallel task execution",
  "Development workflow automation with hooks",
  "Integrating external tools and data via MCP (Model Context Protocol)",
  "AI-assisted code review across front-end, back-end and infrastructure",
  "Remote session management and running agents in the cloud",
  "Git and Docker workflows",
];

const portugueseSkillTexts = [
  "Desenvolvimento assistido por agentes de IA com Claude Code",
  "Orquestração de subagentes e execução de tarefas em paralelo",
  "Automação do fluxo de desenvolvimento com hooks",
  "Integração de ferramentas e dados externos via MCP (Model Context Protocol)",
  "Revisão de código assistida por IA em front-end, back-end e infraestrutura",
  "Gestão de sessões remotas e execução de agentes na cloud",
  "Fluxos de trabalho com Git e Docker",
];

/** The `<li>` of a course in the "recently completed" list. */
function getCompletedCourseItem(courseTitle: string, completedTitle = en.learning.completedTitle) {
  const completedList = screen.getByRole("heading", { name: completedTitle }).nextElementSibling;
  if (!(completedList instanceof HTMLElement)) throw new Error("Completed list not found");
  const completedCourseItem = within(completedList).getByText(courseTitle).closest("li");
  if (!completedCourseItem) throw new Error(`Completed course "${courseTitle}" not found`);
  return completedCourseItem;
}

describe("Learning", () => {
  it("shows the field, courses and topics", () => {
    render(<Learning lang="en" t={en} />);
    expect(screen.getByRole("heading", { name: en.learning.field })).toBeInTheDocument();
    for (const course of learning.courses) expect(screen.getByText(course.title)).toBeInTheDocument();
    for (const topic of learning.topics) expect(screen.getByText(topic)).toBeInTheDocument();
  });

  it("does not mention professional experience", () => {
    const { container } = render(<Learning lang="en" t={en} />);
    expect(container).not.toHaveTextContent(/alongside my role/i);
  });

  it("shows real progress when known, and a completed list", () => {
    const courses: Course[] = [
      { id: "a", title: "Course A", status: "in-progress", progress: 40 },
      { id: "b", title: "Course B", status: "completed", completedOn: "03/2026", url: "https://example.com" },
    ];
    render(<Learning lang="en" t={en} courses={courses} />);
    expect(screen.getByRole("progressbar", { name: "Course A" })).toHaveAttribute("aria-valuenow", "40");
    expect(screen.getByText("40% complete")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: en.learning.completedTitle })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Course B/ })).toHaveAttribute("href", "https://example.com");
    expect(screen.getByText("Completed · Mar 2026")).toBeInTheDocument();
  });

  it("hides the completed list when there is nothing completed", () => {
    const courses: Course[] = [{ id: "a", title: "Course A", status: "in-progress" }];
    render(<Learning lang="en" t={en} courses={courses} />);
    expect(screen.queryByRole("heading", { name: en.learning.completedTitle })).toBeNull();
  });

  it("shows only the Generative AI course in progress, with an indeterminate bar (FR-003)", () => {
    render(<Learning lang="en" t={en} />);
    const inProgressCourseItem = screen.getByText(GENAI_NODEJS_TITLE).closest("li");
    if (!inProgressCourseItem) throw new Error("In-progress course not found");
    expect(within(inProgressCourseItem).getByText(en.learning.course)).toBeInTheDocument();
    expect(within(inProgressCourseItem).getByText(en.learning.inProgress)).toBeInTheDocument();
    expect(screen.queryByRole("progressbar")).toBeNull();
    expect(screen.getAllByText(en.learning.course)).toHaveLength(1);
  });

  it("shows the topics as chips in order (FR-004)", () => {
    render(<Learning lang="en" t={en} />);
    const topicChips = screen.getAllByText(
      (_, element) => element?.tagName === "SPAN" && TOPICS_IN_ORDER.includes(element.textContent ?? ""),
    );
    expect(topicChips.map((topicChip) => topicChip.textContent)).toEqual(TOPICS_IN_ORDER);
  });

  it("lists AI Coder as completed in Dec 2026, never as 'AI Code:' (FR-001)", () => {
    const { container } = render(<Learning lang="en" t={en} />);
    const aiCoderItem = getCompletedCourseItem(AI_CODER_TITLE);
    expect(within(aiCoderItem).getByText("Completed · Dec 2026")).toBeInTheDocument();
    expect(container).not.toHaveTextContent("AI Code:");
  });

  it("shows the AI Coder skills in English, in order, as a list named Skills (FR-002)", () => {
    render(<Learning lang="en" t={en} />);
    const aiCoderItem = getCompletedCourseItem(AI_CODER_TITLE);
    const skillList = within(aiCoderItem).getByRole("list", { name: "Skills" });
    const skillItems = within(skillList).getAllByRole("listitem");
    expect(skillItems.map((skillItem) => skillItem.textContent)).toEqual(englishSkillTexts);
  });

  it("shows the AI Coder skills and completion date in Portuguese (FR-001, FR-002)", () => {
    render(<Learning lang="pt" t={pt} />);
    const aiCoderItem = getCompletedCourseItem(AI_CODER_TITLE, pt.learning.completedTitle);
    expect(within(aiCoderItem).getByText("Concluído · 12/2026")).toBeInTheDocument();
    const skillList = within(aiCoderItem).getByRole("list", { name: "Competências" });
    const skillItems = within(skillList).getAllByRole("listitem");
    expect(skillItems.map((skillItem) => skillItem.textContent)).toEqual(portugueseSkillTexts);
  });

  it("shows a completed course without skills as title and status only (FR-002)", () => {
    const courses: Course[] = [{ id: "b", title: "Course B", status: "completed" }];
    render(<Learning lang="en" t={en} courses={courses} />);
    const completedCourseItem = getCompletedCourseItem("Course B");
    expect(within(completedCourseItem).getByText(en.learning.completed)).toBeInTheDocument();
    expect(within(completedCourseItem).queryByRole("list")).toBeNull();
    expect(screen.queryByText(en.learning.skillsLabel)).toBeNull();
  });
});
