import { useState, useEffect } from 'react';
import { Button, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, User, Chip, Tooltip } from "@heroui/react";
import { Check, X, Search } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const statusColorMap = {
  verified: "success",
  pending: "warning",
  rejected: "danger",
};

const CommitteesPage = () => {
  const [committees, setCommittees] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCommittees = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('committees').select('*, colleges(name)');
    if (error) console.error(error);
    else setCommittees(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchCommittees();
  }, []);

  const handleVerify = async (id) => {
    // In a real app we'd call an API. For now, we simulate update.
    // const { error } = await supabase.from('committees').update({ status: 'verified' }).eq('id', id);
    alert(`Verified committee ${id}`);
    setCommittees(prev => prev.map(c => c.id === id ? { ...c, status: 'verified' } : c));
  };

  const handleReject = async (id) => {
    if(!confirm("Are you sure you want to reject this committee?")) return;
    // const { error } = await supabase.from('committees').delete().eq('id', id);
    alert(`Rejected committee ${id}`);
    setCommittees(prev => prev.filter(c => c.id !== id));
  };

  const renderCell = (committee, columnKey) => {
    const cellValue = committee[columnKey];

    switch (columnKey) {
      case "name":
        return (
          <User
            avatarProps={{radius: "lg", src: committee.logo_url}}
            description={committee.colleges?.name || "Unknown College"}
            name={cellValue}
          >
            {committee.email}
          </User>
        );
      case "status":
         // Mock status for now as it wasn't in the schema initially, assume 'pending' if missing
         const status = committee.status || 'pending'; 
        return (
          <Chip className="capitalize" color={statusColorMap[status]} size="sm" variant="flat">
            {status}
          </Chip>
        );
      case "actions":
        return (
          <div className="relative flex items-center gap-2">
            <Tooltip content="Approve Committee">
              <span className="text-lg text-success cursor-pointer active:opacity-50" onClick={() => handleVerify(committee.id)}>
                <Check size={18} />
              </span>
            </Tooltip>
            <Tooltip color="danger" content="Reject Committee">
              <span className="text-lg text-danger cursor-pointer active:opacity-50" onClick={() => handleReject(committee.id)}>
                <X size={18} />
              </span>
            </Tooltip>
          </div>
        );
      default:
        return cellValue;
    }
  };

  return (
    <div className="p-6">
        <div className="flex justify-between items-end mb-6">
            <h1 className="text-2xl font-bold">Committees</h1>
            <Button color="primary" startContent={<Search size={18} />}>
                Search
            </Button>
        </div>

      <Table aria-label="Example table with custom cells">
        <TableHeader columns={[
            {name: "NAME", uid: "name"},
            {name: "DESCRIPTION", uid: "description"},
            {name: "STATUS", uid: "status"},
            {name: "ACTIONS", uid: "actions"},
        ]}>
          {(column) => (
            <TableColumn key={column.uid} align={column.uid === "actions" ? "center" : "start"}>
              {column.name}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody items={committees} isLoading={loading} loadingContent={<div className="text-white">Loading...</div>}>
          {(item) => (
            <TableRow key={item.id}>
              {(columnKey) => <TableCell>{renderCell(item, columnKey)}</TableCell>}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default CommitteesPage;
