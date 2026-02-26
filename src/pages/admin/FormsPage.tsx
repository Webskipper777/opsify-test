import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FormFieldEditor from "./FormFieldEditor";
import FormSubmissions from "./FormSubmissions";

const FormsPage = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold">Forms</h1>
    <Tabs defaultValue="fields">
      <TabsList>
        <TabsTrigger value="fields">Fields</TabsTrigger>
        <TabsTrigger value="submissions">Submissions</TabsTrigger>
      </TabsList>
      <TabsContent value="fields"><FormFieldEditor /></TabsContent>
      <TabsContent value="submissions"><FormSubmissions /></TabsContent>
    </Tabs>
  </div>
);

export default FormsPage;
