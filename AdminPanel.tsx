import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { ImageCropper } from './ImageCropper';

export const AdminPanel = () => {
  const { projects, clients, contactForms, emailSubscriptions, addProject, addClient } = useData();

  // Project form state
  const [projectForm, setProjectForm] = useState({
    name: '',
    description: '',
    image: '',
  });
  const [projectImageFile, setProjectImageFile] = useState<string>('');
  const [showProjectCropper, setShowProjectCropper] = useState(false);

  // Client form state
  const [clientForm, setClientForm] = useState({
    name: '',
    description: '',
    designation: '',
    image: '',
  });
  const [clientImageFile, setClientImageFile] = useState<string>('');
  const [showClientCropper, setShowClientCropper] = useState(false);

  const handleProjectImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProjectImageFile(reader.result as string);
        setShowProjectCropper(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClientImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setClientImageFile(reader.result as string);
        setShowClientCropper(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProjectCropComplete = (croppedImage: string) => {
    setProjectForm({ ...projectForm, image: croppedImage });
    toast.success('Image cropped successfully!');
  };

  const handleClientCropComplete = (croppedImage: string) => {
    setClientForm({ ...clientForm, image: croppedImage });
    toast.success('Image cropped successfully!');
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (projectForm.name && projectForm.description && projectForm.image) {
      addProject(projectForm);
      setProjectForm({ name: '', description: '', image: '' });
      toast.success('Project added successfully!');
    } else {
      toast.error('Please fill in all fields and upload an image');
    }
  };

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (clientForm.name && clientForm.description && clientForm.designation && clientForm.image) {
      addClient(clientForm);
      setClientForm({ name: '', description: '', designation: '', image: '' });
      toast.success('Client added successfully!');
    } else {
      toast.error('Please fill in all fields and upload an image');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl">Admin Panel</h1>
            <Link to="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="projects" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="contacts">Contact Forms</TabsTrigger>
            <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          </TabsList>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Add New Project</CardTitle>
                <CardDescription>Upload project images and details</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddProject} className="space-y-4">
                  <div>
                    <Label htmlFor="projectImage">Project Image</Label>
                    <Input
                      id="projectImage"
                      type="file"
                      accept="image/*"
                      onChange={handleProjectImageUpload}
                      className="mt-1"
                    />
                    {projectForm.image && (
                      <img src={projectForm.image} alt="Preview" className="mt-2 h-32 rounded" />
                    )}
                  </div>
                  <div>
                    <Label htmlFor="projectName">Project Name</Label>
                    <Input
                      id="projectName"
                      type="text"
                      value={projectForm.name}
                      onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                      placeholder="Enter project name"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="projectDescription">Project Description</Label>
                    <Textarea
                      id="projectDescription"
                      value={projectForm.description}
                      onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                      placeholder="Enter project description"
                      rows={4}
                      className="mt-1"
                    />
                  </div>
                  <Button type="submit">Add Project</Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>All Projects ({projects.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {projects.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No projects added yet</p>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {projects.map((project) => (
                      <div key={project.id} className="border rounded-lg p-4 flex gap-4">
                        <img src={project.image} alt={project.name} className="w-24 h-24 object-cover rounded" />
                        <div className="flex-1">
                          <h3 className="mb-2">{project.name}</h3>
                          <p className="text-sm text-gray-600">{project.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Clients Tab */}
          <TabsContent value="clients" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Add New Client</CardTitle>
                <CardDescription>Upload client testimonials</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddClient} className="space-y-4">
                  <div>
                    <Label htmlFor="clientImage">Client Image</Label>
                    <Input
                      id="clientImage"
                      type="file"
                      accept="image/*"
                      onChange={handleClientImageUpload}
                      className="mt-1"
                    />
                    {clientForm.image && (
                      <img src={clientForm.image} alt="Preview" className="mt-2 h-32 rounded-full" />
                    )}
                  </div>
                  <div>
                    <Label htmlFor="clientName">Client Name</Label>
                    <Input
                      id="clientName"
                      type="text"
                      value={clientForm.name}
                      onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
                      placeholder="Enter client name"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientDesignation">Client Designation</Label>
                    <Input
                      id="clientDesignation"
                      type="text"
                      value={clientForm.designation}
                      onChange={(e) => setClientForm({ ...clientForm, designation: e.target.value })}
                      placeholder="e.g., CEO, Web Developer, Designer"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientDescription">Client Testimonial</Label>
                    <Textarea
                      id="clientDescription"
                      value={clientForm.description}
                      onChange={(e) => setClientForm({ ...clientForm, description: e.target.value })}
                      placeholder="Enter client testimonial"
                      rows={4}
                      className="mt-1"
                    />
                  </div>
                  <Button type="submit">Add Client</Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>All Clients ({clients.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {clients.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No clients added yet</p>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {clients.map((client) => (
                      <div key={client.id} className="border rounded-lg p-4 flex gap-4">
                        <img src={client.image} alt={client.name} className="w-16 h-16 rounded-full object-cover" />
                        <div className="flex-1">
                          <h3 className="mb-1">{client.name}</h3>
                          <p className="text-sm text-gray-500 mb-2">{client.designation}</p>
                          <p className="text-sm text-gray-600">{client.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Forms Tab */}
          <TabsContent value="contacts">
            <Card>
              <CardHeader>
                <CardTitle>Contact Form Submissions ({contactForms.length})</CardTitle>
                <CardDescription>View all contact form responses</CardDescription>
              </CardHeader>
              <CardContent>
                {contactForms.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No contact form submissions yet</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Full Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Mobile</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead>Submitted At</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contactForms.map((form) => (
                        <TableRow key={form.id}>
                          <TableCell>{form.fullName}</TableCell>
                          <TableCell>{form.email}</TableCell>
                          <TableCell>{form.mobileNumber}</TableCell>
                          <TableCell>{form.city}</TableCell>
                          <TableCell>{new Date(form.submittedAt).toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Subscriptions Tab */}
          <TabsContent value="subscriptions">
            <Card>
              <CardHeader>
                <CardTitle>Email Subscriptions ({emailSubscriptions.length})</CardTitle>
                <CardDescription>View all subscribed email addresses</CardDescription>
              </CardHeader>
              <CardContent>
                {emailSubscriptions.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No email subscriptions yet</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Email Address</TableHead>
                        <TableHead>Subscribed At</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {emailSubscriptions.map((subscription) => (
                        <TableRow key={subscription.id}>
                          <TableCell>{subscription.email}</TableCell>
                          <TableCell>{new Date(subscription.subscribedAt).toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Image Croppers */}
      {showProjectCropper && (
        <ImageCropper
          open={showProjectCropper}
          onClose={() => setShowProjectCropper(false)}
          onCropComplete={handleProjectCropComplete}
          imageSrc={projectImageFile}
        />
      )}

      {showClientCropper && (
        <ImageCropper
          open={showClientCropper}
          onClose={() => setShowClientCropper(false)}
          onCropComplete={handleClientCropComplete}
          imageSrc={clientImageFile}
        />
      )}
    </div>
  );
};
