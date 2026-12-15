// 'use client';
// import { useState } from 'react';
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';
// import { Can } from 'apps/web/src/components/auth/Can';
// import { Badge } from 'lucide-react';

// const schema = z.object({
//   number: z.string().min(4, 'Min 4 chars').regex(/^[A-Z0-9-]+$/, 'Uppercase only'),
//   type: z.enum(['TRUCK', 'TEMPO', 'PICKUP']).default('TRUCK'),
//   capacity: z.coerce.number().int().min(1).max(500).default(60),
// });
// type FormValues = z.infer<typeof schema>;

// export default function VehiclesPage() {
//   const [open, setOpen] = useState(false);
//   const [editing, setEditing] = useState<Vehicle | null>(null);
//   const qc = useQueryClient();

//   const { data, isLoading } = useQuery({
//     queryKey: ['vehicles'],
//     queryFn: () => vehiclesApi.list({ isActive: true }),
//   });

//   const createMutation = useMutation({
//     mutationFn: (v: FormValues) => vehiclesApi.create(v),
//     onSuccess: () => { setOpen(false); qc.invalidateQueries({ queryKey: ['vehicles'] }); },
//     onError: (e: Error) => alert(e.message),
//   });

//   const deactivateMutation = useMutation({
//     mutationFn: (id: string) => vehiclesApi.deactivate(id),
//     onSuccess: () => qc.invalidateQueries({ queryKey: ['vehicles'] }),
//     onError: (e: Error) => alert(e.message),
//   });

//   return (
//     <div className="p-6 space-y-4">
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-semibold">Vehicles</h1>
//         <Can permission="vehicle:create">
//           <Button onClick={() => { setEditing(null); setOpen(true); }}>+ Add Vehicle</Button>
//         </Can>
//       </div>

//       {isLoading ? <p className="text-gray-500">Loading...</p> : (
//         <div className="border rounded-lg overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="text-left p-3">Number</th>
//                 <th className="text-left p-3">Type</th>
//                 <th className="text-right p-3">Capacity</th>
//                 <th className="text-left p-3">Status</th>
//                 <th className="text-right p-3">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {data?.items?.map(v => (
//                 <tr key={v.id} className="border-t hover:bg-gray-50">
//                   <td className="p-3 font-mono font-medium">{v.number}</td>
//                   <td className="p-3">{v.type}</td>
//                   <td className="p-3 text-right">{v.capacity}</td>
//                   <td className="p-3">
//                     <Badge status={v.isActive ? 'ACTIVE' : 'INACTIVE'} />
//                   </td>
//                   <td className="p-3 text-right space-x-2">
//                     <Can permission="vehicle:update">
//                       <button className="text-blue-600 hover:underline text-sm"
//                         onClick={() => { setEditing(v); setOpen(true); }}>Edit</button>
//                     </Can>
//                     <Can permission="vehicle:delete">
//                       <button className="text-red-600 hover:underline text-sm"
//                         onClick={() => {
//                           if (confirm(`Deactivate ${v.number}?`)) deactivateMutation.mutate(v.id);
//                         }}>Deactivate</button>
//                     </Can>
//                   </td>
//                 </tr>
//               ))}
//               {!data?.items?.length && (
//                 <tr><td colSpan={5} className="p-3 text-center text-gray-500">No vehicles yet.</td></tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <VehicleModal
//         open={open}
//         onClose={() => setOpen(false)}
//         editing={editing}
//         onSubmit={(v) => editing ? vehiclesApi.update(editing.id, v).then(() => {
//           setOpen(false); qc.invalidateQueries({ queryKey: ['vehicles'] });
//         }) : createMutation.mutate(v)}
//       />
//     </div>
//   );
// }

// function VehicleModal({ open, onClose, editing, onSubmit }: {
//   open: boolean; onClose: () => void; editing: Vehicle | null; onSubmit: (v: FormValues) => void;
// }) {
//   const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
//     resolver: zodResolver(schema),
//     values: editing
//       ? { number: editing.number, type: editing.type, capacity: editing.capacity }
//       : { number: '', type: 'TRUCK', capacity: 60 },
//   });

//   return (
//     <Modal open={open} onClose={onClose} title={editing ? 'Edit Vehicle' : 'Add Vehicle'}>
//       <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//         <Input label="Vehicle Number" {...register('number')} error={errors.number?.message}
//           placeholder="MH-12-AB-1234" className="uppercase" />
//         <div>
//           <label className="text-sm font-medium text-gray-700">Type</label>
//           <select {...register('type')} className="w-full px-3 py-2 border rounded-lg text-sm">
//             <option value="TRUCK">Truck</option>
//             <option value="TEMPO">Tempo</option>
//             <option value="PICKUP">Pickup</option>
//           </select>
//         </div>
//         <Input label="Capacity (cylinders)" type="number" {...register('capacity')} error={errors.capacity?.message} />
//         <div className="flex justify-end gap-2">
//           <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
//           <Button type="submit">{editing ? 'Update' : 'Create'}</Button>
//         </div>
//       </form>
//     </Modal>
//   );
// }