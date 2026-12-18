# Реестр функций и матрица тестирования

Источник: `index27.html`, ветка `cam-native-rebuild`.

## Сводка

- Найдено статическим поиском: **328** объявлений верхнего уровня в **29** разделах.
- Контрактно проверяются через `window.CNC`: **15**.
- Поведенческими unit/E2E тестами покрыто: **0**.
- Пока без тестов: **313**.

> Это первичный реестр, а не доказательство полного покрытия. Не включены методы объектов/классов, вложенные callbacks и анонимные обработчики. Строки — ориентиры текущей версии файла и будут смещаться при правках.

## Группы по разделам

### 0. HELPERS

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `log` | 1344 | нет |
| `readSlider` | 1346 | нет |
| `readCheck` | 1353 | нет |
| `setStatus` | 1358 | нет |
| `showLoading` | 1372 | нет |
| `clamp` | 1384 | нет |
| `setWorkspace` | 1402 | нет |
| `closeAllCamPanels` | 1425 | нет |
| `openWorkspaceAccordion` | 1428 | нет |
| `updateProjectTree` | 1464 | нет |

### 4. THEME

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `isLightTheme` | 1627 | нет |

### 5. THREE SCENE

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `updateOrbitZoomLimits` | 1716 | нет |
| `updateSceneBackground` | 1752 | нет |

### 6. MATERIALS

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `makeStoneTexture` | 1773 | нет |
| `rand` | 1784 | нет |
| `getRoughMaterial` | 1828 | нет |
| `getCSGMaterials` | 1836 | нет |

### 7. SAFE DISPOSE

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `disposeNode` | 1844 | нет |
| `disposeStellaMesh` | 1856 | нет |
| `clearCutPreview` | 1862 | API-контракт |
| `clearPrimitivePreview` | 1887 | нет |
| `clearDimensions` | 1895 | нет |

### 8. CSG EVALUATOR

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `ensureCSGUV` | 1920 | нет |
| `normalizeForCSG` | 1939 | нет |
| `disposeCSGBrush` | 2008 | нет |
| `clearUndoStack` | 2016 | нет |
| `popUndoState` | 2023 | нет |
| `exportOne` | 2036 | нет |
| `createStellaBrush` | 2062 | API-контракт |
| `createActiveStellaBrush` | 2080 | нет |
| `applyActiveTargetTransform` | 2093 | нет |
| `createCutterBrush` | 2128 | API-контракт |
| `isObjectInSceneGraph` | 2157 | нет |
| `replaceObjectPreservingParent` | 2164 | нет |
| `syncTransformControlTarget` | 2179 | нет |
| `replaceStellaFromBrush` | 2188 | API-контракт |
| `isMeshValid` | 2265 | API-контракт |

### 10. MODEL MANAGEMENT

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `removeCurrentModel` | 2323 | нет |

### 11. LOFT (переменная толщина между двумя профилями)

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `buildLoftGeometry` | 2368 | API-контракт |

### 12. POLYGON UTILS (общие)

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `polygonArea` | 2445 | нет |
| `segmentsIntersect` | 2454 | нет |
| `isSelfIntersecting` | 2462 | нет |
| `pointInPolygon` | 2477 | нет |
| `chaikinSmooth` | 2491 | API-контракт |

### 13. STELLA GEOMETRY (стандартные формы)

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `createStellaShape` | 2511 | нет |
| `markBaseGeometryPolished` | 2644 | нет |
| `camAnalyticCaptureExtrudedProfile` | 2659 | нет |
| `camAnalyticEvaluateEdge` | 2710 | нет |
| `camAnalyticBuildSurfaceFrame` | 2717 | нет |
| `createStella` | 2732 | нет |
| `createStellaFromProfile` | 2814 | нет |
| `extrudeProfile` | 2873 | нет |
| `resamplePolygon` | 2887 | нет |

### 14. 3D DIMENSIONS (линейка)

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `makeLabelSprite` | 2920 | нет |
| `makeDimensionLine` | 2941 | нет |
| `updateDimensions` | 2947 | нет |

### 15. PROFILE CANVAS (два профиля: front + back для loft)

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `getActiveProfilePoints` | 3006 | нет |
| `setActiveProfilePoints` | 3010 | нет |
| `getProfileCanvasPos` | 3015 | нет |
| `redrawProfile` | 3022 | нет |
| `drawProfile` | 3045 | нет |
| `updateProfileButtons` | 3090 | нет |

### 16. DRAW CANVAS (с Chaikin, симметрией, сеткой, snap, референсом)

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `syncDrawZoomUI` | 3146 | нет |
| `setDrawZoom` | 3152 | нет |
| `fitAllDrawContours` | 3161 | нет |
| `snapshotDraw` | 3195 | нет |
| `pushDrawUndo` | 3203 | нет |
| `undoDraw` | 3209 | нет |
| `redoDraw` | 3221 | нет |
| `syncActiveContour` | 3235 | нет |
| `updateContourInfo` | 3239 | нет |
| `updateContourStats` | 3250 | нет |
| `refreshDrawPointsRef` | 3262 | нет |
| `getDrawCanvasPos` | 3270 | нет |
| `snapToGrid` | 3277 | нет |
| `findPointNear` | 3286 | нет |
| `findPointNearAnyContour` | 3294 | нет |
| `findContourAtPoint` | 3307 | нет |
| `validateCut` | 3318 | API-контракт |
| `showDrawWarn` | 3326 | нет |
| `getEffectiveContour` | 3333 | нет |
| `redrawDrawCanvas` | 3344 | нет |
| `addPointWithSymmetry` | 3516 | нет |
| `subtractStrokeFromContour` | 3806 | нет |
| `toIntPath` | 3810 | нет |
| `toFloatPath` | 3814 | нет |
| `visit` | 3850 | нет |
| `buildStrokeOutline` | 3866 | нет |
| `cap` | 3878 | нет |
| `simplifyPath` | 3893 | нет |
| `perpendicularDistance` | 3910 | нет |
| `buildParametricAreaContour` | 3976 | нет |
| `updateParametricArea` | 4008 | нет |
| `buildOrnamentContour` | 4041 | нет |
| `add` | 4043 | нет |
| `bezier` | 4044 | нет |
| `insertShape` | 4110 | нет |
| `svgStrokeOutline` | 4161 | нет |
| `extractSvgVectorContours` | 4175 | нет |
| `areaOf` | 4284 | нет |
| `insertTemplate` | 4322 | нет |

### 18. CUT Z + GEOMETRY

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `getSelectedAssemblyCutBounds` | 4567 | нет |
| `cutModelX` | 4586 | нет |
| `cutModelY` | 4592 | нет |
| `mirrorX` | 4596 | нет |
| `mirrorRot` | 4597 | нет |
| `cutterRotationY` | 4598 | нет |
| `getStellaFullDepth` | 4600 | API-контракт |
| `getStellaHalfDepth` | 4606 | API-контракт |
| `getCutDepthMeters` | 4610 | нет |
| `computeNormalCutExtrudeDepth` | 4614 | нет |
| `getCutBevelSizeMeters` | 4618 | нет |
| `getCutWidthMeters` | 4622 | нет |
| `getFrameGapMeters` | 4626 | нет |
| `getSelectedAssemblyZBounds` | 4630 | нет |
| `computeNormalCutZCenter` | 4636 | API-контракт |
| `computeFrameTopZ` | 4649 | API-контракт |
| `computeFrameExtrudeDepth` | 4665 | API-контракт |
| `updateCutZHint` | 4669 | нет |
| `toMeters` | 4711 | нет |
| `contourToShape` | 4718 | нет |
| `contourSignedArea` | 4732 | нет |
| `cleanClosedPath` | 4741 | нет |
| `resampleClosedPath` | 4758 | нет |
| `offsetClosedPathAligned` | 4817 | нет |
| `offsetClosedPath` | 4901 | нет |
| `runOffset` | 4923 | нет |
| `frameCenterlineMeters` | 4977 | нет |
| `camToolGetProfileCurve` | 4994 | нет |
| `sample` | 4996 | нет |
| `smooth` | 4997 | нет |
| `camToolGetProfileWidthFactor` | 5052 | нет |
| `buildFrameGrooveGeometry` | 5065 | нет |
| `pushTri` | 5116 | нет |
| `quad` | 5125 | нет |
| `v3` | 5126 | нет |
| `buildFrameFinishGeometry` | 5166 | нет |
| `computeFrameFinishZCenter` | 5177 | нет |
| `framePreviewRails` | 5189 | нет |
| `toPx` | 5197 | нет |
| `camNormalFinishOffsetRing` | 5205 | нет |
| `buildNormalContourFinishGeometry` | 5233 | нет |
| `factorAt` | 5246 | нет |
| `pushTri` | 5257 | нет |
| `quad` | 5263 | нет |
| `v` | 5264 | нет |
| `outward` | 5283 | нет |
| `computeNormalFinishZCenter` | 5318 | нет |
| `buildBaseCutGeometry` | 5328 | API-контракт |
| `groupContoursWithHoles` | 5383 | API-контракт |

### 19. PATTERN

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `generatePatternInstances` | 5403 | нет |

### 20. 3D PREVIEW

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `schedulePreview` | 5478 | нет |
| `showContourIn3D` | 5493 | нет |
| `showAllContoursIn3D` | 5619 | нет |

### 21. UI LISTENERS (cut params)

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `syncExactWidth` | 5709 | нет |
| `refresh` | 5733 | нет |

### 22. PATTERN UI

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `updatePatternUI` | 5784 | нет |
| `show` | 5795 | нет |

### 23. UNDO (геометрия)

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `pushUndo` | 5839 | нет |

### 24. CSG OPERATIONS

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `getActiveStellaMesh` | 5919 | нет |
| `getSelectedAssemblyMesh` | 5931 | нет |
| `getAssemblyCSGMaterials` | 5945 | нет |
| `createAssemblyTargetBrush` | 5954 | нет |
| `runCSG` | 5970 | нет |
| `getEffectiveContourFor` | 6381 | нет |

### 25. PRIMITIVES (Богатый набор + повороты)

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `makePrimitiveGeometry` | 6508 | нет |
| `getPrimitiveTransform` | 6523 | нет |
| `showPrimitivePreview` | 6547 | нет |
| `runPrimitiveCSG` | 6587 | нет |

### 28. IMPORT / EXPORT

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `registerAdditionalStella` | 6721 | нет |
| `addStellaFromCurrentParameters` | 6731 | нет |
| `duplicateSelectedStella` | 6736 | нет |
| `registerPrimaryAssemblyModel` | 6752 | нет |
| `addImportedAssemblyModel` | 6770 | нет |
| `getAssemblyWorldDimensions` | 6823 | нет |
| `updateAssemblyTransformModeUI` | 6829 | нет |
| `updateAssemblyTransformFields` | 6843 | нет |
| `selectAssemblyTarget` | 6900 | нет |
| `renderAssemblyList` | 6955 | нет |
| `esc` | 6962 | нет |
| `groupSelectedAssemblyItems` | 6994 | нет |
| `ungroupAssembly` | 7011 | нет |
| `deleteAssemblyItem` | 7024 | нет |
| `importSTL` | 7054 | нет |
| `getAssemblyExportTarget` | 7131 | нет |

### 29. SAVE / LOAD PROJECT

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `downloadBlob` | 7183 | нет |
| `arrayBufferToBase64` | 7189 | нет |
| `base64ToArrayBuffer` | 7196 | нет |
| `captureProjectState` | 7202 | нет |
| `restoreProjectState` | 7212 | нет |

### 30. TEXT LINES

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `renderTextLines` | 7339 | нет |
| `updateTextPreview` | 7460 | нет |

### 31. PRICING

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `calculatePrice` | 7589 | нет |
| `updatePriceDisplay` | 7635 | нет |
| `fmt` | 7637 | нет |

### 32. RAYCAST-РИСОВАНИЕ В 3D (Улучшенное)

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `updateSculptLabels` | 7739 | нет |
| `clearSculptOverlay` | 7743 | нет |
| `resetSculptSelection` | 7749 | нет |
| `addSculptSample` | 7755 | нет |
| `raycastSculptAtEvent` | 7781 | нет |
| `refineSculptRegionGeometry` | 7816 | нет |
| `nearestAt` | 7837 | нет |
| `writeDesc` | 7863 | нет |
| `emitTri` | 7870 | нет |
| `pushActiveMeshUndo` | 7899 | нет |
| `discardActiveMeshUndo` | 7914 | нет |
| `smoothReliefSculptSurface` | 7923 | нет |
| `nearestAt` | 7948 | нет |
| `morph` | 7987 | нет |
| `sampleGrid` | 8021 | нет |
| `applyReliefSculpt` | 8049 | нет |
| `camProfileUndo` | 8140 | нет |
| `camEndReset` | 8151 | нет |
| `camEdgeReset` | 8162 | нет |
| `camEndClearVisuals` | 8170 | нет |
| `camEndGetBounds` | 8174 | нет |
| `camEndSelectFace` | 8179 | нет |
| `camEndGetMargins` | 8227 | нет |
| `read` | 8228 | нет |
| `camEndGetWorkRect` | 8231 | нет |
| `camEndBuildPath` | 8238 | нет |
| `addSegment` | 8256 | нет |
| `camEndClipContourToWorkRect` | 8288 | нет |
| `camEndGetAnalyticFaceContour` | 8307 | нет |
| `camEndHasCurvedAnalyticProfile` | 8323 | нет |
| `camEndUpdateAreaControls` | 8330 | нет |
| `camEndGetScaledAnalyticContour` | 8338 | нет |
| `camEndBuildFacePerimeterProfile` | 8355 | нет |
| `factorAt` | 8363 | нет |
| `to3` | 8366 | нет |
| `tri` | 8367 | нет |
| `quad` | 8368 | нет |
| `outward` | 8369 | нет |
| `camEndApplyCut` | 8382 | нет |
| `camStripGetTarget` | 8488 | нет |
| `camStripClearPreview` | 8492 | нет |
| `camStripCancel` | 8500 | нет |
| `camStripReset` | 8520 | нет |
| `camStripBuild` | 8525 | нет |
| `camStripSetPointFromEvent` | 8681 | нет |
| `camStripRenderPreview` | 8722 | нет |
| `scalePctForStatus` | 8757 | нет |
| `camStripGetDefinition` | 8759 | нет |
| `camStripCopyDefinition` | 8779 | нет |
| `camStripLoadDefinition` | 8790 | нет |
| `camStripAskCutMode` | 8830 | нет |
| `finish` | 8840 | нет |
| `onKey` | 8847 | нет |
| `camEdgeClearVisuals` | 8907 | нет |
| `camEdgeParseSelection` | 8912 | нет |
| `camEdgeGetFrame` | 8916 | нет |
| `camEdgeClearSelection` | 8929 | нет |
| `camEdgeSelect` | 8941 | нет |
| `camEdgeBuildCutter` | 8962 | нет |
| `camEdgeOrderMeshPath` | 9038 | нет |
| `add` | 9041 | нет |
| `camEdgeGetProfilePoints` | 9070 | нет |
| `camEdgeResolveAdjacentNormals` | 9082 | нет |
| `read` | 9083 | нет |
| `camEdgeResolveOuterRectSelection` | 9111 | нет |
| `camEdgeBuildMeshCutter` | 9129 | нет |
| `camEdgeBuildAnalyticCutter` | 9229 | нет |
| `pointAt` | 9253 | нет |
| `camEdgeShowPreview` | 9301 | нет |
| `camEdgeApplyCut` | 9353 | нет |
| `camEdgeGetFeatureComponents` | 9389 | нет |
| `vertexKey` | 9393 | нет |
| `camEdgeLocalizeClosedChain` | 9439 | нет |
| `pointForKey` | 9453 | нет |
| `edgeLength` | 9457 | нет |
| `seedOther` | 9460 | нет |
| `walkSide` | 9461 | нет |
| `camEdgePickAnalyticAtEvent` | 9494 | нет |
| `project` | 9508 | нет |
| `camEdgeIsOuterFaceEdge` | 9534 | нет |
| `read` | 9539 | нет |
| `camEdgePickMeshAtEvent` | 9550 | нет |
| `project` | 9566 | нет |
| `camEdgeClearPreview` | 9631 | нет |
| `camZoneGeometryFaces` | 9657 | нет |
| `v` | 9661 | нет |
| `camZoneRefreshOverlay` | 9668 | нет |
| `camZoneUpdateCount` | 9679 | нет |
| `camZoneHit` | 9683 | нет |
| `camZoneSelectSurface` | 9688 | нет |
| `camZonePointInPolygon` | 9712 | нет |
| `camZoneFinishLasso` | 9720 | нет |
| `camZoneSetMode` | 9738 | нет |
| `camZoneClearToolpath` | 9750 | нет |
| `camZoneBuildToolpath` | 9755 | нет |
| `camZoneApplyRealCut` | 9834 | нет |
| `camZoneEndDraw` | 9939 | нет |
| `finishSculptStroke` | 10004 | нет |

### 33. HOTKEYS

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `getImageReliefPlacement` | 10090 | нет |
| `getReliefSettings` | 10091 | нет |
| `getActiveReliefItem` | 10092 | нет |
| `saveActiveReliefSettings` | 10093 | нет |
| `loadReliefItem` | 10094 | нет |
| `renderReliefItemList` | 10095 | нет |
| `updateReliefBatchButtons` | 10096 | нет |
| `removeReliefItem` | 10097 | нет |
| `disposeImageReliefPreview` | 10102 | нет |
| `smoothReliefMaskField` | 10103 | нет |
| `makeImageReliefPreviewTexture` | 10120 | нет |
| `updateImageReliefPreview` | 10132 | нет |
| `syncReliefWidthFromPercent` | 10144 | нет |
| `updateReliefControls` | 10162 | нет |
| `prepareImageReliefBVH` | 10201 | нет |
| `buildImageReliefCutterGeometry` | 10224 | нет |
| `sampleCorner` | 10259 | нет |
| `percentile` | 10305 | нет |
| `hasColorEdge` | 10318 | нет |
| `rotatePoint` | 10361 | нет |
| `vertexAt` | 10366 | нет |
| `interpolate` | 10390 | нет |
| `getGridVertex` | 10407 | нет |
| `addVertex` | 10416 | нет |
| `isBoundaryEdge` | 10431 | нет |
| `emitClippedTriangle` | 10433 | нет |
| `addBottomTriangle` | 10473 | нет |
| `addBlockTop` | 10480 | нет |
| `addBlockBottom` | 10484 | нет |
| `processInteriorBlock` | 10488 | нет |
| `clearImageReliefSurfaceTest` | 10589 | нет |
| `buildImageReliefSurfaceTest` | 10599 | нет |
| `removeImageRelief` | 10712 | нет |

### 34. MOBILE MENU

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `setMobileMenuOpen` | 10849 | нет |

### 35. RESIZE / RENDER

| Функция | Строка | Текущее покрытие |
|---|---:|---|
| `animate` | 10898 | нет |

## Приоритеты следующего этапа

1. Геометрия: loft, polygon utilities, cut bounds, depth/Z calculations, contour grouping/smoothing.
2. Сборка и трансформации: attach/detach, selection, duplicate, group/ungroup, undo/redo.
3. Контуры и профили: validation, holes, preview transforms, pattern placement.
4. CAM/CSG: cutter preparation, overlap validation, atomic failure/rollback, batch progress.
5. Импорт/экспорт/проект: STL/GLB, project serialization, restore, invalid-file handling.
6. UI workflows: import, selection, visibility, controls, mobile workspace.

Функция получает статус unit/E2E только после проверки результата и инвариантов, а не после проверки одного факта её существования.
