import { TooltipProvider } from '@/components/ui/tooltip';
import { NewBillPage } from '@/components/new-bill/NewBillPage';

function App() {
  return (
    <TooltipProvider>
      <div className="h-screen">
        <NewBillPage onClose={() => {}} />
      </div>
    </TooltipProvider>
  );
}

export default App;
