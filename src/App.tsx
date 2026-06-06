import { Provider } from "react-redux";
import { store } from "./redux/store";

import { TaskDashboardPage } from "./components/TaskDashboardPage";
import { Layout } from "./components/Layout";

export function App() {
  return (
    <Provider store={store}>
      <Layout>
        <TaskDashboardPage />
      </Layout>
    </Provider>
  );
}
