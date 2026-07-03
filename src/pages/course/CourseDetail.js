import React, { useState, useEffect, useCallback } from 'react';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import CourseHeader      from '../../components/course/CourseHeader';
import CourseTabs        from '../../components/course/CourseTabs';
import CourseOverviewTab from './CourseOverviewTab';
import MaterialsTab      from './MaterialsTab';
import AssignmentsTab    from './AssignmentsTab';
import StudentsTab       from './StudentsTab';

const CourseDetail = ({ course, onBack }) => {
  const { user }            = useAuth();
  const [tab, setTab]       = useState('overview');
  const [counts, setCounts] = useState({ materials: 0, assignments: 0 });
  const [materials, setMaterials]     = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [students, setStudents]       = useState([]);   // only populated for admin/teacher

  const canManage = user?.role === 'admin' || user?.role === 'teacher';
  const isStudent = user?.role === 'student';

  const fetchOverviewData = useCallback(async () => {
    try {
      // Students never request the enrollment list — not even silently.
      // The backend also blocks it, but we don't make the call at all.
      const requests = [
        API.get(`/materials/course/${course.id}`),
        API.get(`/assignments/course/${course.id}`),
        ...(!isStudent ? [API.get(`/enrollments/course/${course.id}`)] : []),
      ];

      const results = await Promise.all(requests);
      const [mRes, aRes, sRes] = results;

      setMaterials(mRes.data);
      setAssignments(aRes.data);
      if (!isStudent && sRes) setStudents(sRes.data);
      setCounts({ materials: mRes.data.length, assignments: aRes.data.length });
    } catch {}
  }, [course.id, isStudent]);

  useEffect(() => { fetchOverviewData(); }, [fetchOverviewData]);

  // Stable callbacks — must NOT be inline arrows or MaterialsTab/AssignmentsTab
  // will loop infinitely (new function ref → useCallback dep change → refetch → loop).
  const onMaterialsCountChange = useCallback(
    (n) => setCounts((p) => ({ ...p, materials: n })),
    []
  );
  const onAssignmentsCountChange = useCallback(
    (n) => setCounts((p) => ({ ...p, assignments: n })),
    []
  );

  return (
    <div style={{ animation: 'fadeIn 0.25s ease' }}>
      {/* enrollment_count is undefined for students (not returned by API) */}
      <CourseHeader course={course} onBack={onBack} isStudent={isStudent} />

      <div style={{ marginBottom: '1.5rem' }}>
        <CourseTabs
          active={tab}
          onChange={setTab}
          isStudent={isStudent}
          counts={{
            materials:   counts.materials,
            assignments: counts.assignments,
            // students count badge only shown to admin/teacher
            ...(!isStudent && { students: students.length }),
          }}
        />
      </div>

      <div key={tab}>
        {tab === 'overview' && (
          <CourseOverviewTab
            course={course}
            materials={materials}
            assignments={assignments}
            // students prop intentionally omitted for students
            students={isStudent ? null : students}
            isStudent={isStudent}
          />
        )}
        {tab === 'materials' && (
          <MaterialsTab
            courseId={course.id}
            canManage={canManage}
            onCountChange={onMaterialsCountChange}
          />
        )}
        {tab === 'assignments' && (
          <AssignmentsTab
            courseId={course.id}
            canManage={canManage}
            onCountChange={onAssignmentsCountChange}
          />
        )}
        {/* Students tab is entirely absent for student role */}
        {tab === 'students' && !isStudent && (
          <StudentsTab courseId={course.id} />
        )}
      </div>
    </div>
  );
};

export default CourseDetail;