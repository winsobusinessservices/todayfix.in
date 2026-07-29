import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardList,
  Inbox,
  LayoutDashboard,
  Mail,
  Phone,
  Trash2,
  Users,
} from "lucide-react";
import {
  deleteBusiness,
  deleteEnquiry,
  fetchAdminSummary,
  setEnquiryContacted,
} from "../api/directoryApi.js";
import { useDirectoryStore } from "../store/directoryStore.js";

const modules = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "businesses", label: "Business Management", icon: Building2 },
  { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "users", label: "User Management", icon: Users },
];

function AdminPage() {
  const module = useDirectoryStore((state) => state.adminModule);
  const setModule = useDirectoryStore((state) => state.setAdminModule);
  const queryClient = useQueryClient();
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admin-summary"],
    queryFn: fetchAdminSummary,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteBusiness,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin-summary"] }),
  });

  const contactedMutation = useMutation({
    mutationFn: setEnquiryContacted,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin-summary"] }),
  });

  const deleteEnquiryMutation = useMutation({
    mutationFn: deleteEnquiry,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin-summary"] }),
  });

  if (isError) {
    return (
      <div className="container-page py-16">
        <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-700">
          <h1 className="text-lg font-bold">Unable to load admin panel</h1>
          <p className="mt-2 text-sm">{getApiError(error)}</p>
        </div>
      </div>
    );
  }

  if (isLoading || !data) {
    return (
      <div className="container-page py-16 text-muted">
        Loading admin panel...
      </div>
    );
  }

  return (
    <section className="bg-accent py-8">
      <div className="container-page grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-lg border border-line bg-white p-4 shadow-sm">
          <h1 className="px-2 pb-4 text-xl font-bold text-ink">Admin Panel</h1>
          <div className="grid gap-1">
            {modules.map((item) => {
              const Icon = item.icon;
              const active = module === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`flex items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-semibold transition ${
                    active
                      ? "bg-primary text-white"
                      : "text-slate-700 hover:bg-accent hover:text-primary"
                  }`}
                  onClick={() => setModule(item.id)}
                >
                  <Icon size={18} /> {item.label}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="rounded-lg border border-line bg-white p-5 shadow-sm md:p-6">
          {module === "dashboard" ? <Dashboard data={data} /> : null}
          {module === "businesses" ? (
            <BusinessManagement
              businesses={data.businesses}
              onDelete={(id) => deleteMutation.mutate(id)}
            />
          ) : null}
          {module === "enquiries" ? (
            <EnquiryManagement
              enquiries={data.enquiries}
              onContacted={(id, contacted) =>
                contactedMutation.mutate({ id, contacted })
              }
              onDelete={(id) => deleteEnquiryMutation.mutate(id)}
            />
          ) : null}
          {module === "users" ? <UserManagement users={data.users} /> : null}
        </div>
      </div>
    </section>
  );
}

function Dashboard({ data }) {
  const cards = [
    {
      label: "Approved Listings",
      value: data?.totals?.approved ?? 0,
      icon: BadgeCheck,
    },
    {
      label: "Pending Listings",
      value: data?.totals?.pending ?? 0,
      icon: ClipboardList,
    },
    {
      label: "Customer Enquiries",
      value: data?.totals?.enquiries ?? 0,
      icon: Inbox,
    },
    { label: "Users", value: data?.totals?.users ?? 0, icon: Users },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-ink">Dashboard</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-lg border border-line bg-accent p-5"
            >
              <Icon className="text-primary" size={24} />
              <p className="mt-4 text-3xl font-bold text-ink">{card.value}</p>
              <p className="mt-1 text-sm font-semibold text-muted">
                {card.label}
              </p>
            </div>
          );
        })}
      </div>
      <div className="mt-6 rounded-lg border border-line">
        <div className="border-b border-line px-5 py-4">
          <h3 className="font-semibold text-ink">Latest Enquiries</h3>
        </div>
        <div className="divide-y divide-line">
          {data?.enquiries?.slice(0, 5).map((enquiry) => (
            <div
              key={enquiry.id}
              className="grid gap-1 px-5 py-4 md:grid-cols-[1fr_1fr_120px]"
            >
              <span className="font-semibold text-ink">{enquiry.name}</span>
              <span className="text-sm text-muted">
                {enquiry.serviceRequired}
              </span>
              <span className="text-sm font-semibold text-primary">
                {enquiry.status}
              </span>
            </div>
          ))}
          {!data?.enquiries?.length && (
            <div className="px-5 py-4 text-sm text-muted">
              No recent enquiries.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BusinessManagement({ businesses, onApprove, onDelete }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-ink">Business Management</h2>
      <div className="mt-5 overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-950 text-white">
            <tr>
              <th className="px-4 py-3">Business</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {!businesses?.length ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-muted">
                  No businesses found.
                </td>
              </tr>
            ) : (
              businesses.map((business) => (
                <tr key={business.id} className="border-t border-line">
                  <td className="px-4 py-3 font-semibold text-ink">
                    {business.businessName}
                  </td>
                  {/* category & city are objects from backend: { id, name, slug } */}
                  <td className="px-4 py-3 text-muted">
                    {typeof business.category === "object"
                      ? business.category?.name
                      : business.category}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {typeof business.city === "object"
                      ? business.city?.name
                      : business.city}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-md px-2 py-1 text-xs font-semibold ${
                        business.verified
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-accent text-primary"
                      }`}
                    >
                      {business.verified ? "Verified" : "Pending"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      {!business.verified && onApprove && (
                        <button
                          className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-white"
                          type="button"
                          onClick={() => onApprove(business.id)}
                        >
                          <BadgeCheck size={14} /> Approve
                        </button>
                      )}
                      <button
                        className="inline-flex items-center gap-1 rounded-md bg-red-50 px-3 py-2 text-xs font-semibold text-red-600"
                        type="button"
                        onClick={() => onDelete(business.id)}
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EnquiryManagement({ enquiries, onContacted, onDelete }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-ink">Enquiries</h2>
      <div className="mt-5 overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-950 text-white">
            <tr>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Business</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {!enquiries?.length ? (
              <tr>
                <td colSpan="7" className="px-4 py-8 text-center text-muted">
                  No enquiries found.
                </td>
              </tr>
            ) : (
              enquiries.map((enquiry) => (
                <tr key={enquiry.id} className="border-t border-line align-top">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-ink">{enquiry.name}</p>
                    <p className="mt-1 max-w-xs text-xs leading-5 text-muted">
                      {enquiry.message}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-muted">
                    <div className="grid gap-1">
                      <span className="inline-flex items-center gap-1">
                        <Phone size={14} /> {enquiry.mobile || "-"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Mail size={14} /> {enquiry.email || "-"}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {enquiry.serviceRequired || "-"}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {enquiry.city || "-"}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {enquiry.businessName || "General enquiry"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-md px-2 py-1 text-xs font-semibold ${
                        enquiry.contacted
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-accent text-primary"
                      }`}
                    >
                      {enquiry.status ||
                        (enquiry.contacted ? "Contacted" : "New")}
                    </span>
                    <p className="mt-2 text-xs text-muted">
                      {formatDate(enquiry.createdAt)}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-white"
                        type="button"
                        onClick={() =>
                          onContacted(enquiry.id, !enquiry.contacted)
                        }
                      >
                        <CheckCircle2 size={14} />{" "}
                        {enquiry.contacted ? "Mark New" : "Contacted"}
                      </button>
                      <button
                        className="inline-flex items-center gap-1 rounded-md bg-red-50 px-3 py-2 text-xs font-semibold text-red-600"
                        type="button"
                        onClick={() => onDelete(enquiry.id)}
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function UserManagement({ users }) {
  if (!users?.length) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-ink">User Management</h2>
        <p className="mt-4 text-muted">No users found.</p>
      </div>
    );
  }
  return (
    <div>
      <h2 className="text-2xl font-bold text-ink">User Management</h2>
      <div className="mt-5 overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-slate-950 text-white">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Roles</th>
              <th className="px-4 py-3">Provider</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-line">
                <td className="px-4 py-3 font-semibold text-ink">
                  {user.name}
                </td>
                <td className="px-4 py-3 text-muted">{user.email}</td>
                <td className="px-4 py-3">
                  {/* roles is now a plain String from backend e.g. "USER" or "ADMIN" */}
                  {typeof user.roles === "string"
                    ? user.roles
                    : Array.isArray(user.roles)
                      ? user.roles
                          .map((r) => (typeof r === "string" ? r : r.name))
                          .join(", ")
                      : "—"}
                </td>
                <td className="px-4 py-3 text-slate-600">{user.provider}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-md px-2 py-1 text-xs font-semibold ${
                      user.enable
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {user.enable ? "Active" : "Disabled"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function getApiError(error) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    "Please check that the backend is running and your admin session is valid."
  );
}

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default AdminPage;
