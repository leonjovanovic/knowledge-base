/* For the checks in scripts/checks: goes straight to one moment, without playing. */
window.lessonTest = {
  speed(v) { speed = v; },

  /* Shows one moment. step = its number or its id, time = how much of it has played. */
  set(part, wantedDepth, step, time, wantedLook) {
    if (job) {
      job.end(false);
      job = null;
    }
    start = BY[part];
    depth = wantedDepth;
    byHand.clear();
    show = flatten(start);
    current = typeof step === 'number' ? step : find(BY[step]);
    played = time;
    if (wantedLook) {
      look = wantedLook;
      dress();
    }
    writeControls();
    write();
    openAll(openAim());
    cameraFrom = null;
    cameraShare = 1;
    noteY = null;
    EASE.clear();
    draw();
    draw();
    return [show.length, now().id];
  },

  /* The ids of all steps at this depth. */
  count(part, wantedDepth) {
    const old = [start, depth];
    [start, depth] = [BY[part], wantedDepth];
    const ids = flatten(start).map(step => step.id);
    [start, depth] = old;
    return ids;
  },

  /* Where the app is now: number of the step, id, how much has played, is something moving, how many steps. */
  where: () => [current, now().id, +played.toFixed(2), !!job, show.length],

  /* How much of the picture changes between the end of step i and the start of the next one, in %.
     When a part opens or closes, the old picture fades, so nothing jumps. */
  jump(i) {
    const small = () => {
      const copy = document.createElement('canvas'), pen = copy.getContext('2d');
      copy.width = cv.width / 4;
      copy.height = cv.height / 4;
      pen.drawImage(cv, 0, 0, copy.width, copy.height);
      return pen.getImageData(0, 0, copy.width, copy.height).data;
    };
    this.set(start.id, depth, i, 1);
    noPointer = true;
    draw();
    const before = small(), seen = { ...cam }, wasOpen = { ...O }, ids = [show[i].id, show[i + 1].id];
    TOPIC.leave?.(false);
    current = i + 1;
    played = 0;
    const aim = openAim();
    if (now().fades || Object.keys(aim).some(id => Math.abs((wasOpen[id] || 0) - aim[id]) > .01)) {
      noPointer = false;
      return [...ids, 0];
    }
    cameraFrom = () => seen;
    cameraShare = 0;
    Object.assign(O, wasOpen);
    draw();
    const after = small();
    noPointer = false;
    cameraFrom = null;
    cameraShare = 1;
    let changed = 0;
    for (let q = 0; q < before.length; q += 4) {
      if (Math.abs(before[q] - after[q]) + Math.abs(before[q + 1] - after[q + 1]) + Math.abs(before[q + 2] - after[q + 2]) > 60) changed++;
    }
    return [...ids, +(changed / (before.length / 4) * 100).toFixed(2)];
  },
};
