import { FiSettings } from 'react-icons/fi';
import EmptyPage from '../components/EmptyPage.jsx';

export default function Settings() {
  return (
    <EmptyPage
      description="Workspace settings will be available here."
      icon={FiSettings}
      title="Settings"
    />
  );
}
