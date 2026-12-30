// Your starting plan. After first launch, edit it inside the website (not here).
(() => {
  // [exerciseId, your name for it, sets x reps, note]
  const day = (name, sections) => ({ name, sections: sections.map(([title, list], i) => ({
    name: title,
    items: list.map(([ex, label, reps, note], j) => ({ u: `${name}-${i}-${j}`, ex, name: label || '', reps: reps || '', note: note || '' }))
  })) });
  window.DEFAULT_DAYS = {
    push: day('Push', [
      ['Mobility and warm-up', [['x_updog'], ['x_snow'], ['x_disloc'], ['x_tspine'], ['x_sqst'], ['Pushups', 'Push-ups'], ['Dips_-_Triceps_Version', 'Dips (double bar)']]],
      ['Chest', [['Dumbbell_Bench_Press', 'DB flat chest press', '3 x 12'], ['Leverage_Incline_Chest_Press', 'Machine incline chest press', '3 x 12'], ['Incline_Dumbbell_Flyes', 'Incline DB chest flyes', '', 'Keep elbows bent (about 90 degrees), don’t go straight']]],
      ['Shoulders', [['Dumbbell_Shoulder_Press', 'Seated DB shoulder press'], ['Side_Lateral_Raise', 'Lateral raise', '', 'Bend your elbows slightly'], ['Front_Dumbbell_Raise', 'Front raise'], ['Seated_Bent-Over_Rear_Delt_Raise', 'Bent-over DB reverse flyes']]],
      ['Triceps', [['Standing_Dumbbell_Triceps_Extension', 'Overhead extension (double arm)'], ['Bench_Dips', 'Bench dips']]],
      ['Core', [['Dead_Bug'], ['Butt_Lift_Bridge', 'Hip bridge'], ['Plank']]],
      ['Stretches', [['Dynamic_Chest_Stretch'], ['Shoulder_Stretch'], ['Triceps_Stretch'], ['Childs_Pose']]]
    ]),
    pull: day('Pull', [
      ['Mobility and warm-up', [['Cat_Stretch', 'Cat and camel'], ['x_bird'], ['x_spider', 'Spider move'], ['Worlds_Greatest_Stretch', 'World’s greatest stretch'], ['x_tspine', 'T-spine rotation'], ['x_sqst'], ['Cat_Stretch', 'Cat and camel']]],
      ['Back', [['Barbell_Deadlift', 'Deadlift'], ['Wide-Grip_Lat_Pulldown', 'Lat pulldown'], ['Seated_Cable_Rows', 'Seated cable mid row'], ['Bent_Over_Barbell_Row', 'Bent-over overhand row (DB or BB)'], ['One-Arm_Dumbbell_Row', 'Single-arm row']]],
      ['Biceps', [['Hammer_Curls', 'Hammer curl (DB, cable or bar)'], ['Dumbbell_Bicep_Curl', 'Curls']]],
      ['Abs', [['Flat_Bench_Lying_Leg_Raise', 'Leg raises'], ['Crunches', 'Full extension crunch'], ['x_alttoe']]],
      ['Core', [['Plank', 'Plank', '1 min'], ['x_plankt'], ['Dead_Bug'], ['Butt_Lift_Bridge', 'Hip bridge']]],
      ['Stretches', [['Childs_Pose'], ['Overhead_Lat'], ['Standing_Biceps_Stretch']]]
    ]),
    legs: day('Legs', [
      ['Mobility and warm-up', [['Cat_Stretch', 'Cat and camel'], ['x_bird'], ['Hip_Circles_prone', 'Kneeling thigh rotation'], ['x_9090', '90 degree hip rotation'], ['Butt_Lift_Bridge', 'Hip bridge (with abduction and adduction)'], ['x_sqst']]],
      ['Legs', [['Bodyweight_Squat', 'Free squats'], ['Leg_Press', 'Leg press'], ['Split_Squats', 'Split squats'], ['Plie_Dumbbell_Squat', 'Sumo squats'], ['Stiff-Legged_Barbell_Deadlift', 'Stiff-leg deadlift'], ['Standing_Calf_Raises', 'Calf raises']]],
      ['Stretches', [['Hamstring_Stretch'], ['All_Fours_Quad_Stretch'], ['Standing_Gastrocnemius_Calf_Stretch']]]
    ])
  };
})();
