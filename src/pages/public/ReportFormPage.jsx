import { notify } from '../../utils/helpers.js'

import { categories, regionList } from '../../utils/constants.js'
import { useEcoTrace } from '../../useEcoTrace.js'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Shield, ShieldCheck, Upload, X } from 'lucide-react'

export function ReportFormPage() {
  const { createReport, data } = useEcoTrace()
  const navigate = useNavigate()
  const [images, setImages] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({ title: '', category: '', region: '', district: '', community: '', location: '', description: '', observedAt: '', reporter: '', contact: '', lat: '', lng: '' })
  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))
  const addImages = (event) => {
    const files = Array.from(event.target.files || [])
    const allowed = files.filter((file) => file.type.startsWith('image/') && file.size <= 850000)
    if (allowed.length !== files.length) notify('Choose image files under 850 KB each.', 'error')
    let remaining = Math.max(0, 3 - images.length)
    allowed.slice(0, remaining).forEach((file) => {
      const reader = new FileReader()
      reader.onload = () => setImages((current) => current.length < 3 ? [...current, { name: file.name, src: reader.result }] : current)
      reader.onerror = () => notify(`Could not read ${file.name}.`, 'error')
      reader.readAsDataURL(file)
    })
    event.target.value = ''
  }
  const submit = (event) => {
    event.preventDefault()
    if (form.description.trim().length < 30) { notify('Please provide at least 30 characters describing what you observed.', 'error'); return }
    const contactIsEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact)
    const contactIsPhone = /^\+?[\d\s().-]+$/.test(form.contact) && form.contact.replace(/\D/g, '').length >= 8
    if (form.contact && !contactIsEmail && !contactIsPhone) { notify('Enter a valid email address or phone number.', 'error'); return }
    setSubmitting(true)
    const fallbackSite = data.sites.find((site) => site.region === form.region) || data.sites[0]
    const record = {
      ...form,
      lat: form.lat === '' ? fallbackSite.lat : Number(form.lat),
      lng: form.lng === '' ? fallbackSite.lng : Number(form.lng),
      observedAt: new Date(form.observedAt).toISOString(),
      reporter: form.reporter.trim() || 'Community contributor',
      evidence: images.map((image) => image.src),
    }
    const id = createReport(record)
    notify('Your report was submitted. Thank you for sharing your observation.')
    navigate(`/reports/${id}`)
  }
  return <><div className="wrap page-wrap form-page">
    <Link className="back-link" to="/"><ArrowLeft size={15} /> Back to home</Link>
    <div className="form-heading"><div className="eyebrow">COMMUNITY REPORTING</div><h1>Share what you observed.</h1><p>Your details help reviewers understand what happened and where. Please describe what you saw without making assumptions about its cause.</p></div>
    <div className="notice-banner"><ShieldCheck size={18} /><div><strong>Submitting a report does not mean the incident has been officially verified.</strong><span>Information provided will be subject to review. Contact information is optional, but reports are not guaranteed to be anonymous.</span></div></div>
    <form className="report-form content-card" onSubmit={submit}>
      <div className="form-section-title"><span>01</span><div><h2>About the observation</h2><p>Tell us what you noticed.</p></div></div>
      <label className="field-label">Report title <i>Required</i><input required maxLength={100} value={form.title} onChange={update('title')} placeholder="A short, clear summary" /></label>
      <div className="form-row"><label className="field-label">Environmental concern <i>Required</i><select required value={form.category} onChange={update('category')}><option value="">Select a category</option>{categories.map((x) => <option key={x}>{x}</option>)}</select></label><label className="field-label">Date observed <i>Required</i><input type="date" required max={new Date().toISOString().slice(0, 10)} value={form.observedAt} onChange={update('observedAt')} /></label></div>
      <label className="field-label">What did you observe? <i>Required</i><textarea required minLength={30} maxLength={2000} rows={5} value={form.description} onChange={update('description')} placeholder="Describe only what you observed. Include details that may help an independent reviewer." /><span className="field-hint">{form.description.length}/2,000 · Minimum 30 characters</span></label>
      <div className="form-divider" />
      <div className="form-section-title"><span>02</span><div><h2>Where did it happen?</h2><p>A general location is helpful. Pinpoint coordinates are optional.</p></div></div>
      <div className="form-row"><label className="field-label">Region <i>Required</i><select required value={form.region} onChange={update('region')}><option value="">Select region</option>{regionList.map((x) => <option key={x}>{x}</option>)}</select></label><label className="field-label">District <i>Required</i><input required maxLength={80} value={form.district} onChange={update('district')} placeholder="District or municipality" /></label></div>
      <div className="form-row"><label className="field-label">Community <i>Required</i><input required maxLength={80} value={form.community} onChange={update('community')} placeholder="Town, village or community" /></label><label className="field-label">Specific location / landmark<input maxLength={120} value={form.location} onChange={update('location')} placeholder="Nearby landmark, road or waterway" /></label></div>
      <div className="form-row"><label className="field-label">Latitude <span>(optional)</span><input type="number" step="any" min="-90" max="90" value={form.lat} onChange={update('lat')} placeholder="e.g. 5.6037" /></label><label className="field-label">Longitude <span>(optional)</span><input type="number" step="any" min="-180" max="180" value={form.lng} onChange={update('lng')} placeholder="e.g. -0.1870" /></label></div>
      <div className="form-divider" />
      <div className="form-section-title"><span>03</span><div><h2>Supporting material</h2><p>Upload up to 3 images. Do not include personal or identifying information.</p></div></div>
      <label className="upload-box"><Upload size={19} /><strong>Select images to upload</strong><span>JPG, PNG or WebP · up to 850 KB per image · 3 images maximum</span><input type="file" accept="image/*" multiple onChange={addImages} /></label>
      {images.length > 0 && <div className="upload-previews">{images.map((image, index) => <div key={`${image.name}-${index}`}><img src={image.src} alt={`Selected evidence ${index + 1}`} /><button type="button" aria-label={`Remove ${image.name}`} onClick={() => setImages((current) => current.filter((_, i) => i !== index))}><X size={14} /></button><small>{image.name}</small></div>)}</div>}
      <div className="form-divider" />
      <div className="form-section-title"><span>04</span><div><h2>About you <span className="optional-text">Optional</span></h2><p>Providing a way to follow up may help reviewers.</p></div></div>
      <div className="form-row"><label className="field-label">Your name<input maxLength={80} value={form.reporter} onChange={update('reporter')} placeholder="Display name (optional)" /></label><label className="field-label">Email or phone<input maxLength={120} value={form.contact} onChange={update('contact')} placeholder="Contact information (optional)" /></label></div>
      <div className="form-submit-row"><span><Shield size={15} /> Your report is shared for public viewing after submission.</span><button type="submit" className="button button-primary" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit report'} <ArrowRight size={16} /></button></div>
    </form>
  </div></>
}
