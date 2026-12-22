import { useEffect, useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, Eye, EyeOff, X, Save, RefreshCw } from "lucide-react";
import { apiRequest } from "../../lib/api";

const emptyForm = { name: "", description: "", image: "", sortOrder: "0", isActive: true };

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [modal, setModal] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function loadCategories() {
    setBusy(true);
    setError("");
    try {
      const data = await apiRequest("/categories/admin-list");
      setCategories(Array.isArray(data.categories) ? data.categories : []);
    } catch (e) {
      setError(e.message || "Categories load nahi ho paayi.");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => { loadCategories(); }, []);

  const filtered = useMemo(() => categories.filter(category => {
    const matchesSearch = `${category.name} ${category.description || ""}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || (filter === "visible" ? category.isActive : !category.isActive);
    return matchesSearch && matchesFilter;
  }), [categories, search, filter]);

  function openAdd() {
    setEditingId(null);
    setForm({ ...emptyForm });
    setNotice("");
    setModal(true);
  }

  function openEdit(category) {
    setEditingId(category.id);
    setForm({
      name: category.name || "",
      description: category.description || "",
      image: category.image || "",
      sortOrder: String(category.sortOrder || 0),
      isActive: category.isActive
    });
    setNotice("");
    setModal(true);
  }

  async function saveCategory(event) {
    event.preventDefault();
    if (!form.name.trim()) return setNotice("Category name required hai.");
    setBusy(true);
    setNotice("");
    try {
      const payload = {
        ...form,
        name: form.name.trim(),
        sortOrder: Math.max(0, Number(form.sortOrder) || 0)
      };
      await apiRequest(editingId ? `/categories/${editingId}` : "/categories", {
        method: editingId ? "PATCH" : "POST",
        body: JSON.stringify(payload)
      });
      setModal(false);
      setNotice(editingId ? "Category updated successfully." : "Category created successfully.");
      await loadCategories();
    } catch (e) {
      setNotice(e.message || "Category save nahi hui.");
    } finally {
      setBusy(false);
    }
  }

  async function toggleVisibility(category) {
    try {
      await apiRequest(`/categories/${category.id}`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !category.isActive })
      });
      await loadCategories();
      setNotice(`${category.name} visibility updated.`);
    } catch (e) { setError(e.message); }
  }

  async function deleteCategory(category) {
    if (!window.confirm(`Delete "${category.name}"? This cannot be undone.`)) return;
    try {
      await apiRequest(`/categories/${category.id}`, { method: "DELETE" });
      setNotice("Category deleted successfully.");
      await loadCategories();
    } catch (e) { setError(e.message); }
  }

  const visibleCount = categories.filter(item => item.isActive).length;
  const productTotal = categories.reduce((sum, item) => sum + Number(item.productCount || 0), 0);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE MANAGEMENT</p>
          <h1 className="font-serif text-3xl text-[#071A32]">Categories</h1>
          <p className="mt-2 text-sm text-[#8A877F]">Manage shopping categories and organise your product catalogue.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={loadCategories} className="flex items-center gap-2 rounded-lg border border-[#E8E2D8] bg-white px-4 py-3 text-xs"><RefreshCw size={14}/> Refresh</button>
          <button onClick={openAdd} className="flex items-center gap-2 rounded-lg bg-[#071A32] px-4 py-3 text-xs font-semibold text-white"><Plus size={15}/> Add Category</button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#ECE7DE] bg-white p-5"><p className="text-xs text-[#8A877F]">Total categories</p><p className="mt-2 text-2xl font-semibold text-[#071A32]">{categories.length}</p></div>
        <div className="rounded-xl border border-[#ECE7DE] bg-white p-5"><p className="text-xs text-[#8A877F]">Visible categories</p><p className="mt-2 text-2xl font-semibold text-[#071A32]">{visibleCount}</p></div>
        <div className="rounded-xl border border-[#ECE7DE] bg-white p-5"><p className="text-xs text-[#8A877F]">Products assigned</p><p className="mt-2 text-2xl font-semibold text-[#071A32]">{productTotal}</p></div>
      </div>

      {(notice || error) && <div className="rounded-lg border border-[#E8E0D6] bg-white p-3 text-sm">{error || notice}<button onClick={() => {setError("");setNotice("");}} className="float-right"><X size={16}/></button></div>}

      <section className="overflow-hidden rounded-xl border border-[#ECE7DE] bg-white">
        <div className="flex flex-wrap items-center gap-3 border-b border-[#F0ECE5] p-4">
          <Search size={17} className="text-[#8A877F]"/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search categories..." className="min-w-[180px] flex-1 bg-transparent py-2 text-sm outline-none"/>
          <select value={filter} onChange={e => setFilter(e.target.value)} className="rounded-lg border border-[#E8E2D8] bg-white p-2 text-xs">
            <option value="all">All categories</option><option value="visible">Visible</option><option value="hidden">Hidden</option>
          </select>
          <span className="text-xs text-[#8A877F]">{filtered.length} categories</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]">
              <tr>{["CATEGORY", "PRODUCTS", "SORT ORDER", "VISIBILITY", "ACTIONS"].map(label => <th key={label} className="px-5 py-4">{label}</th>)}</tr>
            </thead>
            <tbody>
              {filtered.map(category => (
                <tr key={category.id} className="border-t border-[#F1EEE8] hover:bg-[#FCFBF9]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {category.image ? <img src={category.image} alt="" className="h-12 w-10 rounded object-cover"/> : <div className="h-12 w-10 rounded bg-[#F3EFE8]"/>}
                      <div><p className="font-semibold text-[#071A32]">{category.name}</p><p className="mt-1 text-[10px] text-[#969087]">{category.slug}</p></div>
                    </div>
                  </td>
                  <td className="px-5 py-4">{category.productCount || 0}</td>
                  <td className="px-5 py-4">{category.sortOrder || 0}</td>
                  <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-[10px] ${category.isActive ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>{category.isActive ? "Visible" : "Hidden"}</span></td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <button title="Edit" onClick={() => openEdit(category)} className="text-[#071A32]"><Pencil size={15}/></button>
                      <button title={category.isActive ? "Hide" : "Show"} onClick={() => toggleVisibility(category)}>{category.isActive ? <EyeOff size={15}/> : <Eye size={15}/>}</button>
                      <button title="Delete" onClick={() => deleteCategory(category)} className="text-red-600"><Trash2 size={15}/></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan="5" className="px-5 py-12 text-center text-sm text-[#969087]">{busy ? "Loading categories..." : "No categories found."}</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {modal && <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-3">
        <form onSubmit={saveCategory} className="w-full max-w-xl space-y-5 rounded-xl bg-white p-6 shadow-2xl">
          <div className="flex items-center justify-between"><div><h2 className="font-serif text-2xl text-[#071A32]">{editingId ? "Edit Category" : "Add Category"}</h2><p className="mt-1 text-xs text-[#8A877F]">Category details for your store.</p></div><button type="button" onClick={() => setModal(false)}><X/></button></div>
          <label className="block text-xs">Category name<input required maxLength="80" value={form.name} onChange={e => setForm(v => ({...v,name:e.target.value}))} className="mt-1 w-full rounded-lg border p-3"/></label>
          <label className="block text-xs">Description<textarea maxLength="500" rows="3" value={form.description} onChange={e => setForm(v => ({...v,description:e.target.value}))} className="mt-1 w-full rounded-lg border p-3"/></label>
          <label className="block text-xs">Category image URL<input value={form.image} onChange={e => setForm(v => ({...v,image:e.target.value}))} placeholder="https://..." className="mt-1 w-full rounded-lg border p-3"/></label>
          {form.image && <img src={form.image} alt="Category preview" className="h-32 w-24 rounded object-cover"/>}
          <label className="block text-xs">Display order<input type="number" min="0" value={form.sortOrder} onChange={e => setForm(v => ({...v,sortOrder:e.target.value}))} className="mt-1 w-full rounded-lg border p-3"/></label>
          <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={form.isActive} onChange={e => setForm(v => ({...v,isActive:e.target.checked}))}/> Visible on storefront</label>
          <div className="flex justify-end gap-3 border-t pt-4"><button type="button" onClick={() => setModal(false)} className="border px-5 py-3 text-xs">Cancel</button><button disabled={busy} className="flex items-center gap-2 bg-[#071A32] px-5 py-3 text-xs text-white disabled:opacity-50"><Save size={15}/>{busy ? "Saving..." : "Save Category"}</button></div>
          {notice && <p className="text-xs text-[#8A5A32]">{notice}</p>}
        </form>
      </div>}
    </div>
  );
}
