
import React, { useState, useMemo } from 'react';

// Recruitment candidate type
type Candidate = {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  hireDate: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'pending';
};

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Table, TableHead, TableRow, TableCell, TableBody } from '@/components/ui/table';
import { Drawer } from '@/components/ui/drawer';
import { Dialog } from '@/components/ui/dialog';
import { Select } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useStore } from '@/store/useStore';

export default function Recruitment() {
  // Export candidates as CSV
  function handleExportCandidates() {
    const rows = [
      ['Name', 'Email', 'Phone', 'Department', 'Position', 'Hire Date', 'Status'],
      ...candidates.map(c => [c.name, c.email, c.phone, c.department, c.position, c.hireDate, c.status])
    ];
    const csv = rows.map(r => r.map(x => `"${x}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'candidates.csv';
    a.click();
  }
  // State and store hooks
  const [search, setSearch] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editCandidate, setEditCandidate] = useState<Candidate | null>(null);
    const [form, setForm] = useState<Omit<Candidate, 'id'>>({
      name: '', email: '', phone: '', department: '', position: '', hireDate: '', avatar: '', status: 'pending'
    });
    const [formError, setFormError] = useState('');
    const [viewCandidate, setViewCandidate] = useState<Candidate | null>(null);
    const [confirmDelete, setConfirmDelete] = useState<Candidate | null>(null);
    const [exporting, setExporting] = useState(false);
  
    // Use Zustand store for persistent candidates
    const candidates = [
      ...useStore(s => s.recruitmentCandidates || []),
      { id: '1', name: 'Alice Johnson', email: 'alice.johnson@university.edu', phone: '+1 (555) 101-2020', department: 'Physics', position: 'Professor', hireDate: '2020-01-15', status: 'active' as 'active', avatar: '' },
      { id: '2', name: 'Bob Smith', email: 'bob.smith@university.edu', phone: '+1 (555) 102-2021', department: 'Chemistry', position: 'Lecturer', hireDate: '2019-03-22', status: 'pending' as 'pending', avatar: '' },
      { id: '3', name: 'Carol Lee', email: 'carol.lee@university.edu', phone: '+1 (555) 103-2022', department: 'Biology', position: 'Assistant Professor', hireDate: '2021-07-10', status: 'active' as 'active', avatar: '' },
      { id: '4', name: 'David Kim', email: 'david.kim@university.edu', phone: '+1 (555) 104-2023', department: 'Mathematics', position: 'Professor', hireDate: '2018-11-05', status: 'inactive' as 'inactive', avatar: '' },
      { id: '5', name: 'Emma Brown', email: 'emma.brown@university.edu', phone: '+1 (555) 105-2024', department: 'Computer Science', position: 'Lecturer', hireDate: '2022-02-28', status: 'active' as 'active', avatar: '' },
      { id: '6', name: 'Frank Green', email: 'frank.green@university.edu', phone: '+1 (555) 106-2025', department: 'Physics', position: 'Associate Professor', hireDate: '2020-09-12', status: 'pending' as 'pending', avatar: '' },
      { id: '7', name: 'Grace Hall', email: 'grace.hall@university.edu', phone: '+1 (555) 107-2026', department: 'Chemistry', position: 'Professor', hireDate: '2017-04-18', status: 'active' as 'active', avatar: '' },
      { id: '8', name: 'Henry Young', email: 'henry.young@university.edu', phone: '+1 (555) 108-2027', department: 'Biology', position: 'Lecturer', hireDate: '2021-12-10', status: 'active' as 'active', avatar: '' },
      { id: '9', name: 'Ivy King', email: 'ivy.king@university.edu', phone: '+1 (555) 109-2028', department: 'Mathematics', position: 'Assistant Professor', hireDate: '2019-08-22', status: 'inactive' as 'inactive', avatar: '' },
      { id: '10', name: 'Jack Scott', email: 'jack.scott@university.edu', phone: '+1 (555) 110-2029', department: 'Computer Science', position: 'Professor', hireDate: '2016-05-30', status: 'active' as 'active', avatar: '' },
      { id: '11', name: 'Karen Adams', email: 'karen.adams@university.edu', phone: '+1 (555) 111-2030', department: 'Physics', position: 'Lecturer', hireDate: '2018-10-14', status: 'pending' as 'pending', avatar: '' },
      { id: '12', name: 'Liam Turner', email: 'liam.turner@university.edu', phone: '+1 (555) 112-2031', department: 'Chemistry', position: 'Associate Professor', hireDate: '2017-03-19', status: 'active' as 'active', avatar: '' },
      { id: '13', name: 'Mia Evans', email: 'mia.evans@university.edu', phone: '+1 (555) 113-2032', department: 'Biology', position: 'Professor', hireDate: '2015-12-25', status: 'active' as 'active', avatar: '' },
      { id: '14', name: 'Noah Clark', email: 'noah.clark@university.edu', phone: '+1 (555) 114-2033', department: 'Mathematics', position: 'Lecturer', hireDate: '2022-09-03', status: 'pending' as 'pending', avatar: '' },
      { id: '15', name: 'Olivia Lewis', email: 'olivia.lewis@university.edu', phone: '+1 (555) 115-2034', department: 'Computer Science', position: 'Assistant Professor', hireDate: '2016-06-17', status: 'active' as 'active', avatar: '' },
      { id: '16', name: 'Paul Walker', email: 'paul.walker@university.edu', phone: '+1 (555) 116-2035', department: 'Physics', position: 'Professor', hireDate: '2013-03-08', status: 'inactive' as 'inactive', avatar: '' },
      { id: '17', name: 'Quinn Baker', email: 'quinn.baker@university.edu', phone: '+1 (555) 117-2036', department: 'Chemistry', position: 'Lecturer', hireDate: '2019-11-29', status: 'active' as 'active', avatar: '' },
      { id: '18', name: 'Ruby Carter', email: 'ruby.carter@university.edu', phone: '+1 (555) 118-2037', department: 'Biology', position: 'Associate Professor', hireDate: '2018-04-02', status: 'pending' as 'pending', avatar: '' },
      { id: '19', name: 'Sam Mitchell', email: 'sam.mitchell@university.edu', phone: '+1 (555) 119-2038', department: 'Mathematics', position: 'Professor', hireDate: '2011-08-15', status: 'active' as 'active', avatar: '' },
      { id: '20', name: 'Tina Foster', email: 'tina.foster@university.edu', phone: '+1 (555) 120-2039', department: 'Computer Science', position: 'Lecturer', hireDate: '2020-05-21', status: 'active' as 'active', avatar: '' }
    ];
    const setCandidates = useStore(s => s.setRecruitmentCandidates);
  
    // Departments list
    const departments = useMemo(() => Array.from(new Set(candidates.map(c => c.department))).filter(Boolean), [candidates]);
  
    // Filtered and searched candidates
    const filtered = useMemo(() => {
      let data = candidates;
      if (departmentFilter) data = data.filter(c => c.department === departmentFilter);
      if (search) {
        const s = search.toLowerCase();
        data = data.filter(c =>
          c.name.toLowerCase().includes(s) ||
          c.email.toLowerCase().includes(s) ||
          c.department.toLowerCase().includes(s)
        );
      }
      return data;
    }, [candidates, search, departmentFilter]);
  
    // Validation helpers
    function isEmailUnique(email: string, id?: string) {
      return !candidates.some(c => c.email === email && c.id !== id);
    }
    function validateForm(f: typeof form, editing = false) {
      if (!f.name || !f.email || !f.phone || !f.department || !f.position || !f.hireDate) {
        setFormError('All fields are required.'); return false;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) {
        setFormError('Invalid email format.'); return false;
      }
      if (!isEmailUnique(f.email, editing && editCandidate ? editCandidate.id : undefined)) {
        setFormError('Email must be unique.'); return false;
      }
      setFormError('');
      return true;
    }
  
    // CRUD actions
    function handleAdd() {
      if (!validateForm(form)) return;
      setCandidates([...candidates, { ...form, id: generateId() }]);
      setModalOpen(false); setFormError('');
      setForm({ name: '', email: '', phone: '', department: '', position: '', hireDate: '', avatar: '', status: 'pending' });
    }
    function handleEdit() {
      if (!editCandidate) return;
      if (!validateForm(form, true)) return;
      setCandidates(candidates.map(c => c.id === editCandidate.id ? { ...c, ...form } : c));
      setEditCandidate(null); setModalOpen(false); setFormError('');
      setForm({ name: '', email: '', phone: '', department: '', position: '', hireDate: '', avatar: '', status: 'pending' });
    }
    function handleDelete() {
      if (!confirmDelete) return;
      setCandidates(candidates.filter(c => c.id !== confirmDelete.id));
      setConfirmDelete(null);
    }
  
    // Export as CSV
    function handleExport() {
      const rows = [
        ['Name', 'Department', 'Position', 'Email', 'Status', 'Phone', 'Join Date'],
        ...filtered.map(c => [c.name, c.department, c.position, c.email, c.status, c.phone, c.hireDate])
      ];
      const csv = rows.map(r => r.map(x => `"${x}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'recruitment.csv'; a.click();
      setExporting(false);
    }
  
    // Avatar upload
    function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new window.FileReader();
        reader.onload = ev => {
          const result = ev.target?.result;
          if (typeof result === 'string') {
            setForm(f => ({ ...f, avatar: result }));
          }
        };
        reader.readAsDataURL(file);
      }
    }
  
    // UI
    return (
      <div className="min-h-screen bg-background">
        <header className="py-8 text-center bg-gradient-hero border-b">
          <h1 className="text-4xl font-bold mb-2 text-white">Faculty Recruitment</h1>
          <p className="text-lg opacity-90 mb-4 text-white">Manage candidates, search, filter, and perform actions</p>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 border border-blue-700" onClick={() => setModalOpen(true)}>
              Add Candidate
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white" onClick={handleExportCandidates} aria-label="Export Candidates">
              Export Candidates
            </Button>
          </div>
        </header>
        <div className="container py-8">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Recruitment Candidates</CardTitle>
              <CardDescription>Manage all faculty recruitment candidates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4 mb-4 items-center">
                <Input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="w-64" />
                <select value={departmentFilter} onChange={e => setDepartmentFilter(e.target.value)} className="border rounded px-2 py-1">
                  <option value="">All Departments</option>
                  {departments.map(dep => (
                    <option key={dep} value={dep}>{dep}</option>
                  ))}
                </select>
                <Button onClick={() => { setModalOpen(true); setEditCandidate(null); setForm({ name: '', email: '', phone: '', department: '', position: '', hireDate: '', avatar: '', status: 'pending' }); }}>Add Candidate</Button>
                <Button onClick={() => setExporting(true)}>Export</Button>
              </div>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Position</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filtered.map(c => (
                    <TableRow key={c.id}>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Avatar className="h-8 w-8"><AvatarImage src={c.avatar} alt={c.name} /><AvatarFallback>{c.name[0]}</AvatarFallback></Avatar>
                          <span className="ml-1">{c.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="pl-2 pr-2 whitespace-nowrap">{c.department}</TableCell>
                      <TableCell className="pl-2 pr-2 whitespace-nowrap">{c.position}</TableCell>
                      <TableCell className="pl-2 pr-2 whitespace-nowrap">{c.email}</TableCell>
                      <TableCell className="pl-2 pr-2 whitespace-nowrap">
                        <Badge variant={c.status === 'active' ? 'default' : c.status === 'pending' ? 'outline' : 'destructive'}>{c.status}</Badge>
                      </TableCell>
                      <TableCell className="pl-2 pr-2 whitespace-nowrap">
                        <Button size="sm" onClick={() => { setEditCandidate(c); setForm({ ...c }); setModalOpen(true); }}>Edit</Button>
                        <Button size="sm" onClick={() => setViewCandidate(c)}>View</Button>
                        <Button size="sm" variant="destructive" onClick={() => setConfirmDelete(c)}>Delete</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filtered.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-muted-foreground">No candidates found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
  
          {/* Add/Edit Modal */}
          {modalOpen && (
            <Dialog open={modalOpen} onOpenChange={setModalOpen}>
              <Card className="max-w-lg mx-auto">
                <CardHeader><CardTitle>{editCandidate ? 'Edit Candidate' : 'Add Candidate'}</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {formError && <div className="text-red-500 text-sm">{formError}</div>}
                  <div className="flex gap-4">
                    <div>
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={form.avatar} alt={form.name} />
                        <AvatarFallback>{form.name?.[0]}</AvatarFallback>
                      </Avatar>
                      <input type="file" accept="image/*" className="mt-2" onChange={handleAvatarChange} />
                    </div>
                    <div className="flex-1 space-y-2">
                      <Label>Name</Label>
                      <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                      <Label>Email</Label>
                      <Input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                      <Label>Phone</Label>
                      <Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                      <Label>Department</Label>
                      <Input value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))} />
                      <Label>Position</Label>
                      <Input value={form.position} onChange={e => setForm(f => ({ ...f, position: e.target.value }))} />
                      <Label>Join Date</Label>
                      <Input type="date" value={form.hireDate} onChange={e => setForm(f => ({ ...f, hireDate: e.target.value }))} />
                      <Label>Status</Label>
                      <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Candidate['status'] }))} className="border rounded px-2 py-1">
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button onClick={editCandidate ? handleEdit : handleAdd}>{editCandidate ? 'Save' : 'Add'}</Button>
                    <Button variant="outline" onClick={() => { setModalOpen(false); setEditCandidate(null); setFormError(''); }}>Cancel</Button>
                  </div>
                </CardContent>
              </Card>
            </Dialog>
          )}
  
          {/* View Modal */}
          {viewCandidate && (
            <Dialog open={!!viewCandidate} onOpenChange={() => setViewCandidate(null)}>
              <Card className="max-w-lg mx-auto">
                <CardHeader>
                  <CardTitle>{viewCandidate.name}</CardTitle>
                  <CardDescription>{viewCandidate.position} - {viewCandidate.department}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4 items-center">
                    <Avatar className="h-20 w-20"><AvatarImage src={viewCandidate.avatar} alt={viewCandidate.name} /><AvatarFallback>{viewCandidate.name[0]}</AvatarFallback></Avatar>
                    <div>
                      <div className="font-semibold">Email:</div> {viewCandidate.email}
                      <div className="font-semibold">Phone:</div> {viewCandidate.phone}
                      <div className="font-semibold">Join Date:</div> {viewCandidate.hireDate}
                      <div className="font-semibold">Status:</div> <Badge variant={viewCandidate.status === 'active' ? 'default' : viewCandidate.status === 'pending' ? 'outline' : 'destructive'}>{viewCandidate.status}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Dialog>
          )}
  
          {/* Confirm Delete Dialog */}
          {confirmDelete && (
            <Dialog open={!!confirmDelete} onOpenChange={() => setConfirmDelete(null)}>
              <Card className="max-w-md mx-auto">
                <CardHeader><CardTitle>Confirm Delete</CardTitle></CardHeader>
                <CardContent>
                  <div>Are you sure you want to delete {confirmDelete.name}?</div>
                  <div className="flex gap-2 justify-end mt-4">
                    <Button onClick={handleDelete} variant="destructive">Delete</Button>
                    <Button variant="outline" onClick={() => setConfirmDelete(null)}>Cancel</Button>
                  </div>
                </CardContent>
              </Card>
            </Dialog>
          )}
  
          {/* Export Modal */}
          {exporting && (
            <Dialog open={exporting} onOpenChange={setExporting}>
              <Card className="max-w-md mx-auto">
                <CardHeader><CardTitle>Export Candidates</CardTitle></CardHeader>
                <CardContent>
                  <div className="mb-4">Export filtered candidates as CSV.</div>
                  <Button onClick={handleExport}>Export CSV</Button>
                  <Button variant="outline" onClick={() => setExporting(false)}>Cancel</Button>
                </CardContent>
              </Card>
            </Dialog>
          )}
        </div>
      </div>
    );
  }
