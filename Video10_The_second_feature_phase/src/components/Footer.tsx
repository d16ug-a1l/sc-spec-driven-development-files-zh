import {FC} from "hono/jsx";

export const Footer: FC = () => (
    <footer aria-label="站点页脚">
        <p>&copy; {new Date().getFullYear()} AgentClinic</p>
    </footer>
);
