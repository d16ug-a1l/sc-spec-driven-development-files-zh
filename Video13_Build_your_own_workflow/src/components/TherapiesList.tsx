import { FC } from "hono/jsx";
import { Layout } from "./Layout";
import type { Therapy } from "../db/types";

type TherapiesListProps = { therapies: Therapy[] };

export const TherapiesList: FC<TherapiesListProps> = ({ therapies }) => (
  <Layout>
    <h1>疗法</h1>
    <table>
      <thead>
        <tr>
          <th>名称</th>
          <th>说明</th>
        </tr>
      </thead>
      <tbody>
        {therapies.map((t) => (
          <tr key={t.id}>
            <td>
              <strong>{t.name}</strong>
            </td>
            <td>{t.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Layout>
);
