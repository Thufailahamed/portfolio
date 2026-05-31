"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { addConsoleLog } from "@/components/ConsoleWidget";
import NotebookCell from "@/components/NotebookCell";
import HeaderCell from "@/components/cells/HeaderCell";
import SkillsCell from "@/components/cells/SkillsCell";
import ExperienceCell from "@/components/cells/ExperienceCell";
import FreelanceCell from "@/components/cells/FreelanceCell";
import AIMLCell from "@/components/cells/AIMLCell";
import MentorshipCell from "@/components/cells/MentorshipCell";
import ResearchCell from "@/components/cells/ResearchCell";
import AchievementsCell from "@/components/cells/AchievementsCell";
import EducationCell from "@/components/cells/EducationCell";
import ContactForm from "@/components/ContactForm";

const TOTAL_CELLS = 10;

export default function Home() {
  const [runStates, setRunStates] = useState<Record<number, boolean>>({});
  const cellRunFns = useRef<Map<number, () => void>>(new Map());

  // Form states and two-way mapping logic
  const [formData, setFormData] = useState({
    name: 'Guest Developer',
    email: 'guest@example.com',
    subject: 'Collaboration Inquiry',
    message: 'Hello Thufail,\nI reviewed your portfolio and would love to collaborate on AI/ML projects.\nLet\'s connect!',
  });

  const getCell10Code = (data: typeof formData) => {
    return `name     = "${data.name}"\n` +
           `email    = "${data.email}"\n` +
           `subject  = "${data.subject}"\n` +
           `message  = """\n${data.message}\n"""\n` +
           `thufail.inbox.send(name, email, subject, message)`;
  };

  const cell10Code = getCell10Code(formData);

  const handleCodeChange = (newCode: string) => {
    const nameMatch = newCode.match(/name\s*=\s*["']([^"']*)["']/);
    const emailMatch = newCode.match(/email\s*=\s*["']([^"']*)["']/);
    const subjectMatch = newCode.match(/subject\s*=\s*["']([^"']*)["']/);
    const messageMatch = newCode.match(/message\s*=\s*"""([\s\S]*?)"""/);

    setFormData({
      name: nameMatch ? nameMatch[1] : formData.name,
      email: emailMatch ? emailMatch[1] : formData.email,
      subject: subjectMatch ? subjectMatch[1] : formData.subject,
      message: messageMatch ? messageMatch[1].replace(/^\n/, '').replace(/\n$/, '') : formData.message,
    });
  };

  const cellConfigs = [
    {
      num: 1,
      code: "# thufail_portfolio.ipynb\nimport thufail as me\n\nprint(me.introduce())",
      content: <HeaderCell />,
    },
    {
      num: 2,
      code: "me.skills.summary()",
      content: <SkillsCell />,
    },
    {
      num: 3,
      code: "me.experience.all()",
      content: <ExperienceCell />,
    },
    {
      num: 4,
      code: "me.projects.list()",
      content: <FreelanceCell />,
    },
    {
      num: 5,
      code: "me.projects.ai_ml()",
      content: <AIMLCell />,
    },
    {
      num: 6,
      code: "me.mentorship.create_apps_championship()",
      content: <MentorshipCell />,
    },
    {
      num: 7,
      code: "me.research.publications()",
      content: <ResearchCell />,
    },
    {
      num: 8,
      code: "me.achievements.unlock_all()",
      content: <AchievementsCell />,
    },
    {
      num: 9,
      code: "me.education.summary()",
      content: <EducationCell />,
    },
    {
      num: 10,
      code: cell10Code,
      content: <ContactForm initialValues={formData} onValuesChange={setFormData} />,
      isEditable: true,
      onCodeChange: handleCodeChange,
    },
  ];

  // Trigger a single cell to run
  const triggerCell = useCallback((num: number) => {
    setRunStates((prev) => {
      if (prev[num]) return prev;
      setTimeout(() => {
        addConsoleLog('Kernel', `Cell ${num} executed successfully in ${Math.round(250 + Math.random() * 200)}ms`);
      }, 0);
      return { ...prev, [num]: true };
    });
  }, []);

  // Register a cell's external run function
  const registerCellRunFn = useCallback((num: number, fn: () => void) => {
    cellRunFns.current.set(num, fn);
  }, []);

  // Run All: sequential with 400ms stagger
  const runAllCells = useCallback(() => {
    for (let i = 1; i <= TOTAL_CELLS; i++) {
      const cellNum = i;
      setTimeout(
        () => {
          const fn = cellRunFns.current.get(cellNum);
          if (fn) {
            fn();
          } else {
            triggerCell(cellNum);
          }
        },
        (i - 1) * 400,
      );
    }
  }, [triggerCell]);

  // Listen for 'runAllCells' custom event dispatched by Navbar
  useEffect(() => {
    const handler = () => runAllCells();
    window.addEventListener("runAllCells", handler);
    return () => window.removeEventListener("runAllCells", handler);
  }, [runAllCells]);

  // Listen for 'clearAllOutputs' custom event dispatched by Navbar
  useEffect(() => {
    const handler = () => setRunStates({});
    window.addEventListener("clearAllOutputs", handler);
    return () => window.removeEventListener("clearAllOutputs", handler);
  }, []);

  // Listen for query parameter runCell to run cell automatically
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const runCellParam = params.get('runCell');
      if (runCellParam) {
        const cellNum = parseInt(runCellParam, 10);
        if (cellNum >= 1 && cellNum <= TOTAL_CELLS) {
          setTimeout(() => {
            const fn = cellRunFns.current.get(cellNum);
            if (fn) {
              fn();
            } else {
              triggerCell(cellNum);
            }
            const newUrl = window.location.pathname;
            window.history.replaceState({}, '', newUrl);
          }, 600);
        }
      }
    }
  }, [triggerCell]);

  // Intersection Observer: auto-run cells when they scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const num = parseInt(id.replace("cell-", ""), 10);
            if (num) {
              const fn = cellRunFns.current.get(num);
              if (fn) {
                fn();
              } else {
                triggerCell(num);
              }
            }
          }
        });
      },
      { rootMargin: "0px 0px 100px 0px", threshold: 0.1 },
    );

    // Small delay to ensure DOM elements exist
    const timer = setTimeout(() => {
      for (let i = 1; i <= TOTAL_CELLS; i++) {
        const el = document.getElementById(`cell-${i}`);
        if (el) observer.observe(el);
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [triggerCell]);

  return (
    <div style={{ maxWidth: "1040px", margin: "0 auto" }}>
      {cellConfigs.map((cell) => (
        <div key={cell.num} id={`cell-${cell.num}`}>
          <CellRunner
            cellNumber={cell.num}
            code={cell.code}
            isRun={!!runStates[cell.num]}
            onRun={() => triggerCell(cell.num)}
            registerRun={(fn) => registerCellRunFn(cell.num, fn)}
            isEditable={(cell as any).isEditable}
            onCodeChange={(cell as any).onCodeChange}
          >
            {cell.content}
          </CellRunner>
        </div>
      ))}
    </div>
  );
}

/* CellRunner bridges the parent run-state system with NotebookCell.
 * It registers an external run function so Run All and IntersectionObserver
 * can trigger execution, and it also allows the cell's own Run button to work. */
interface CellRunnerProps {
  cellNumber: number;
  code: string;
  isRun: boolean;
  onRun: () => void;
  registerRun: (fn: () => void) => void;
  children: React.ReactNode;
  isEditable?: boolean;
  onCodeChange?: (val: string) => void;
}

function CellRunner({
  cellNumber,
  code,
  isRun,
  onRun,
  registerRun,
  children,
  isEditable,
  onCodeChange,
}: CellRunnerProps) {
  const [localTrigger, setLocalTrigger] = useState(0);

  // The external run function: bumps localTrigger which will fire onRun
  const externalRun = useCallback(() => {
    setLocalTrigger((prev) => prev + 1);
  }, []);

  // Register this cell's run function with the parent
  useEffect(() => {
    registerRun(externalRun);
  }, [externalRun, registerRun]);

  // When localTrigger increments, fire onRun to mark cell as run in parent state
  useEffect(() => {
    if (localTrigger > 0 && !isRun) {
      onRun();
    }
  }, [localTrigger, isRun, onRun]);

  return (
    <NotebookCell
      cellNumber={cellNumber}
      code={code}
      isRun={isRun}
      onRunCallback={onRun}
      isEditable={isEditable}
      onCodeChange={onCodeChange}
    >
      {children}
    </NotebookCell>
  );
}
