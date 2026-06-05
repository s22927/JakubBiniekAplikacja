import { Layout } from "./components/Layout";
import { TaskDashboardPage } from "./components/TaskDashboardPage";
import { TaskProvider } from "./context-api";

function App() {
  return (
    <TaskProvider>
      <Layout>
        <TaskDashboardPage />
      </Layout>
    </TaskProvider>
  );
}

export default App;
