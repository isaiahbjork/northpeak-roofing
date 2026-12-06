"""Register each AI-aged "before" onto its "after" photo so the slider lines up exactly.
SIFT features + RANSAC homography (median reprojection error < 1 px), then both images are cropped to the
same 4:3 box inside the warped before's valid area and saved as photos-incoming/aligned-<id>-{after,before}.jpg.
Run once when a pair changes: python3 tools/align.py   (then python3 tools/photos.py)"""
import cv2, numpy as np
from pathlib import Path
SRC = Path(__file__).resolve().parent.parent / 'photos-incoming'
# after-photo crop boxes (in the after photo scaled to 1600 px on its long side), all 4:3
CROPS = {'Wzub0VR4OHU': (4, 70, 1064, 865), 'mrSuM73pmsw': (110, 10, 1498, 1051), 'VcWqA204WWY': (8, 8, 1592, 1196)}
for s, box in CROPS.items():
    A = cv2.imread(str(SRC / f'{s}.jpg')); B = cv2.imread(str(SRC / f'before-{s}.jpg'))
    sc = 1600 / max(A.shape[:2]); A = cv2.resize(A, None, fx=sc, fy=sc, interpolation=cv2.INTER_AREA)
    sift = cv2.SIFT_create(8000)
    ka, da = sift.detectAndCompute(cv2.cvtColor(A, cv2.COLOR_BGR2GRAY), None)
    kb, db = sift.detectAndCompute(cv2.cvtColor(B, cv2.COLOR_BGR2GRAY), None)
    good = [m for m, n in cv2.BFMatcher().knnMatch(db, da, k=2) if m.distance < 0.7 * n.distance]
    pb = np.float32([kb[g.queryIdx].pt for g in good]); pa = np.float32([ka[g.trainIdx].pt for g in good])
    H, inl = cv2.findHomography(pb, pa, cv2.RANSAC, 3.0)
    err = np.linalg.norm(cv2.perspectiveTransform(pb[inl.ravel() == 1][None], H)[0] - pa[inl.ravel() == 1], axis=1)
    W = cv2.warpPerspective(B, H, (A.shape[1], A.shape[0]), flags=cv2.INTER_LANCZOS4)
    M = cv2.warpPerspective(np.full(B.shape[:2], 255, np.uint8), H, (A.shape[1], A.shape[0]), flags=cv2.INTER_NEAREST)
    x0, y0, x1, y1 = box
    assert M[y0:y1, x0:x1].min() == 255, f'{s}: crop leaves the warped before'
    for im, tag in ((A, 'after'), (W, 'before')):
        cv2.imwrite(str(SRC / f'aligned-{s}-{tag}.jpg'), cv2.resize(im[y0:y1, x0:x1], (1200, 900), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 92])
    print(s, 'inliers', int(inl.sum()), 'median error px', round(float(np.median(err)), 2))
