# Healthcare Linkage System Implementation Plan

The project aims to build a healthcare ecosystem that connects patients with hospitals, doctors, and pharmacies. Key features include doctor availability scheduling and a pharmacy drug availability/procurement system.

## Scope Summary
- **User Personas:** Patients, Doctors (Hospital Staff), and Pharmacists.
- **Doctor/Hospital Module:** Search doctors, view availability, and schedule appointments.
- **Pharmacy/Drug Module:** Search pharmacies by drug availability and price, linking patients to reputable stores post-diagnosis.
- **Unified Dashboard:** A central hub for patients to track appointments and prescriptions.

## Non-Goals
- Real-time video consultation (telemedicine) - out of scope for MVP.
- Real-time payment processing (handled as "pay at facility" or mock transactions).
- Complex medical record encryption (standard client-side simulation).

## Assumptions
- Persistence will be handled via `localStorage` to simulate a database.
- The diagnosis/prescription flow will be a simplified workflow within the app.
- Reputable pharmacies are pre-defined in a mock dataset.

## Affected Areas
- **UI/Layout:** Navigation for different roles, responsive dashboard.
- **State Management:** Complex shared state for scheduling and prescription tracking.
- **Components:** Calendar/Scheduler, Search/Filters for drugs/doctors, Notification system.

## Phases

### Phase 1: Foundation & Core UI (frontend_engineer)
- Set up routing (React Router).
- Define base layouts for Patient, Doctor, and Pharmacist views.
- Implement shared UI components (Cards, Search bars, Badges).
- Deliverables: Functional shell with navigation and placeholder views.

### Phase 2: Doctor Discovery & Scheduling (frontend_engineer)
- Create mock data for Hospitals and Doctors.
- Implement search/filter for doctors by specialty and hospital.
- Build the appointment booking flow (date/time selection).
- Deliverables: Searchable doctor directory and functional booking interface.

### Phase 3: Pharmacy & Prescription Linkage (frontend_engineer)
- Create mock data for Pharmacies and Drug inventory (availability/pricing).
- Build the "Diagnosis to Drug" flow: Doctor issues a mock prescription, Patient sees pharmacy recommendations.
- Implement drug search for patients.
- Deliverables: Pharmacy directory and prescription-to-pharmacy mapping.

### Phase 4: User Dashboards & Data Persistence (frontend_engineer)
- Implement `localStorage` logic to save appointments and prescriptions.
- Build separate dashboards for Patients (my visits, my drugs) and Doctors (my schedule).
- Final UI polish and responsiveness checks.
- Deliverables: End-to-end functional flow with data persistence.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the entire application structure, logic, and state management using the phased approach.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** Create a multi-role healthcare application with scheduling and pharmacy linkage.
- **Files:**
  - `src/App.tsx`: Main routing and layout.
  - `src/components/`: Modular components for Search, Calendars, and Lists.
  - `src/hooks/`: Custom hooks for `localStorage` persistence and state.
  - `src/data/`: Mock data for hospitals, doctors, drugs, and pharmacies.
- **Depends on:** none
- **Acceptance criteria:**
  - Patient can book a doctor appointment.
  - Doctor can view appointments and "prescribe" drugs (mock action).
  - Patient can see a list of pharmacies stocking the prescribed drug with price comparisons.
  - Data persists across page reloads using `localStorage`.
