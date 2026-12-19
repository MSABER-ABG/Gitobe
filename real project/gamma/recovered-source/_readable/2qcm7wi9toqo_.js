;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "99218f40-75b2-9e0a-8190-e06c6124f581");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 321872, (e) => {
  "use strict";
  var i = e.i(75495);
  e.s(["f", () => i.f]);
}, 9765, (e) => {
  "use strict";
  let i, t, a, s;
  e.i(723844);
  var d = e.i(294608), r = e.i(227350), l = e.i(191788), n = e.i(124896), o = e.i(875748), c = e.i(650292), u = e.i(990820);
  let m = { status: "idle", files: [], fetchedAt: 0 }, p = (e2) => ({ ref: (0, d.f)((0, r.f)({ fileId: e2.fileId, pageId: e2.mainPageId })), fileId: e2.fileId, role: e2.role, archived: e2.archived ?? false, title: e2.title, updatedAt: Date.parse(e2.updatedTime) }), f = (i = u.H, t = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), (0, o.f)((e2, d2) => {
    let r2 = (d3) => {
      t.add(d3), e2((e3) => ({ provenance: { ...e3.provenance, [d3]: { ...e3.provenance[d3] ?? m, status: "ready" === (e3.provenance[d3] ?? m).status ? "ready" : "loading" } } })), i(d3).then((i2) => {
        let t2 = i2.map(p);
        s.delete(d3), e2((e3) => ({ provenance: { ...e3.provenance, [d3]: { status: "ready", files: t2, fetchedAt: Date.now() } } }));
      }).catch((i2) => {
        console.warn(`[session-resources] provenance fetch failed (session=${d3})`, i2), e2((e3) => ({ provenance: { ...e3.provenance, [d3]: { ...e3.provenance[d3] ?? m, status: "error", fetchedAt: Date.now() } } }));
      }).finally(() => {
        t.delete(d3), a.delete(d3) && r2(d3);
      });
    };
    return { provenance: {}, resolve: (e3) => {
      if (!(0, c.Z)() || !e3 || t.has(e3)) return;
      let i2 = d2().provenance[e3] ?? m, a2 = Date.now(), l2 = "error" === i2.status ? 3e4 : 3e5, n2 = s.get(e3) ?? -1 / 0;
      "idle" !== i2.status && a2 - i2.fetchedAt < l2 && i2.fetchedAt > n2 || r2(e3);
    }, invalidate: (e3) => {
      s.set(e3, Date.now()), t.has(e3) && a.add(e3);
    } };
  })), h = (e2) => {
    f.getState().invalidate(e2), f.getState().resolve(e2);
  }, g = [];
  e.s(["U", 0, (e2) => e2.reduce((e3, i2) => "created" !== i2.role || i2.archived ? e3 : null === e3 || i2.updatedAt > e3.updatedAt ? i2 : e3, null), "M", 0, h, "O", 0, (e2, i2 = f) => {
    for (let [t2, a2] of Object.entries(i2.getState().provenance)) a2.files.some((i3) => i3.fileId === e2) && (i2.getState().invalidate(t2), i2.getState().resolve(t2));
  }, "v", 0, (e2, i2) => {
    let t2 = (0, l.useRef)(0);
    (0, l.useEffect)(() => {
      if (0 === i2) return;
      let a2 = () => {
        t2.current = Date.now(), f.getState().invalidate(e2), f.getState().resolve(e2);
      }, s2 = t2.current + 1e4 - Date.now();
      if (s2 <= 0) return void a2();
      let d2 = setTimeout(a2, s2);
      return () => clearTimeout(d2);
    }, [e2, i2]);
  }, "s", 0, (e2) => {
    let i2 = (0, n.f)(f, (i3) => e2 ? i3.provenance[e2] : void 0);
    e2 && f.getState().resolve(e2);
    let t2 = i2?.files.filter((e3) => "created" === e3.role).length ?? 0;
    return (0, l.useEffect)(() => {
      if (!e2 || t2 < 2) return;
      let i3 = setInterval(() => {
        "visible" === document.visibilityState && h(e2);
      }, 3e4);
      return () => clearInterval(i3);
    }, [e2, t2]), i2?.files ?? g;
  }]);
}, 50635, (e) => {
  "use strict";
  var i = e.i(159080);
  let t = i.f`
  fragment DefaultThemeFontFields on ThemeFont {
    id
    name
    url
  }
`;
  i.f`
  fragment SourceThemeFields on Theme {
    id
    workspaceId
    name
    headingFont
    headingFontWeight
    bodyFont
    bodyFontWeight
    accentColor
    logoUrl
    config
    priority
    previewUrl
    archived
    createdTime
    updatedTime
  }
`;
  let a = i.f`
  ${t}
  fragment DefaultThemeFields on Theme {
    id
    workspaceId
    name
    headingFont
    headingFontWeight
    bodyFont
    bodyFontWeight
    accentColor
    logoUrl
    config
    priority
    previewUrl
    archived
    createdTime
    updatedTime
    fonts {
      ... on ThemeFont {
        ...DefaultThemeFontFields
      }
    }
  }
`;
  i.f`
  ${a}
  # Mutations whose results are written into the GetThemes list (via
  # cache.writeQuery) must select every field GetThemes selects — including
  # createdBy — or Apollo drops the write with "Missing field" errors.
  fragment ThemeCreatedByFields on Theme {
    createdBy {
      id
      displayName
      email
      profileImageUrl
    }
  }

  mutation CreateTheme($input: CreateThemeInput!) {
    createTheme(input: $input) {
      ...DefaultThemeFields
      ...ThemeCreatedByFields
      docCount
    }
  }

  mutation UpdateTheme($input: UpdateThemeInput!) {
    updateTheme(input: $input) {
      ...DefaultThemeFields
      ...ThemeCreatedByFields
      docCount
    }
  }

  mutation MakeThemeStandard($id: ID!, $newId: ID) {
    makeThemeStandard(id: $id, newId: $newId) {
      ...DefaultThemeFields
      docCount
    }
  }

  mutation DuplicateTheme($id: ID!) {
    duplicateTheme(id: $id) {
      ...DefaultThemeFields
      ...ThemeCreatedByFields
    }
  }

  query GetTheme($id: ID) {
    theme(id: $id) {
      ...DefaultThemeFields
      ...ThemeCreatedByFields
    }
  }

  query GetThemeWithCount($id: ID) {
    theme(id: $id) {
      ...DefaultThemeFields
      ...ThemeCreatedByFields
      docCount
      siteCount
    }
  }

  query GetThemes($workspaceId: ID, $archived: Boolean) {
    themes(workspaceId: $workspaceId, archived: $archived) {
      ...DefaultThemeFields
      ...ThemeCreatedByFields
    }
  }

  mutation ArchiveTheme($id: ID!) {
    archiveTheme(id: $id) {
      ...DefaultThemeFields
      ...ThemeCreatedByFields
      docCount
      siteCount
    }
  }

  mutation UnarchiveTheme($id: ID!) {
    unarchiveTheme(id: $id) {
      ...DefaultThemeFields
      ...ThemeCreatedByFields
    }
  }

  query GetFileThemeData($fileId: ID!) {
    file(id: $fileId) {
      id
      theme {
        id
      }
      fileTheme {
        ...DefaultThemeFields
      }
    }
  }

  mutation UpdateFileThemeData($input: UpdateFileThemeInput!) {
    updateFileTheme(input: $input) {
      id
      fileTheme {
        ...DefaultThemeFields
      }
      theme {
        ...DefaultThemeFields
      }
    }
  }

  mutation RestoreThemeFromSnapshot($input: RestoreThemeFromSnapshotInput!) {
    restoreThemeFromSnapshot(input: $input)
  }
`;
  let s = i.f`
  fragment DefaultDomainsFields on Domain {
    id
    name
    status
    builtin
    createdTime
    updatedTime
    setupMethod
    siteId
    canonical
  }
`;
  i.f`
  fragment FileSiteFragment on Site {
    id
    workspaceId
    name
    domains {
      ...DefaultDomainsFields
    }
    hasCustomDomain
    currentDeployment {
      id
      buildHost
      deploymentTime
      siteSettings
    }
    createdTime
    updatedTime
    previewUrl
    archived
    enabled
    faviconUrl
    createdBy {
      email
      profileImageUrl
      displayName
      id
    }
    navEnabled
    navContent
    gtmContainerId
    metaPixelId
  }
`, i.f`
  ${a}
  ${s}
  fragment SiteFragment on Site {
    ...FileSiteFragment
    themeId
    theme {
      ...DefaultThemeFields
    }
    files {
      id
      title
      workspaceAccess
      pages {
        ...MinimalPageFields
      }
    }
  }

  mutation UpdateSite($input: UpdateSiteInput!) {
    updateSite(input: $input) {
      id
      name
      faviconUrl
      themeId
      navEnabled
      navContent
      gtmContainerId
      metaPixelId
    }
  }

  mutation AddDomain($input: AddDomainInput!) {
    addDomain(input: $input) {
      id
      domains {
        id
        name
        status
      }
    }
  }

  mutation DeleteDomain($id: ID!) {
    deleteDomain(id: $id) {
      id
    }
  }

  mutation changeBuiltinDomain($input: ChangeBuiltinDomainInput!) {
    changeBuiltinDomain(input: $input) {
      id
      domains {
        name
        status
        builtin
      }
    }
  }

  query GetSite($id: ID!) {
    site(id: $id) {
      ...SiteFragment
    }
  }

  # When moving to files, we only care about a subset of the fields from the
  # site query.
  query GetSiteForFile($id: ID!) {
    site(id: $id) {
      ...FileSiteFragment
    }
  }

  query GetDomains($workspaceId: ID!, $name: String!) {
    domains(workspaceId: $workspaceId, name: $name) {
      ...DefaultDomainsFields
      siteId
      siteName
      siteArchived
    }
  }

  query GetPublishedPageWithSnapshot($id: ID!) {
    publishedPage(id: $id) {
      id
      title
      file {
        id
        title
        archived
        disabled
        workspace {
          products
          id
          # NB: Need this so that useCan works properly.
          __typename
        }
        theme {
          ...DefaultThemeFields
        }
        site {
          id
          hasCustomDomain
          faviconUrl
          navEnabled
          navContent
          gtmContainerId
          metaPixelId
        }
        createdTime
        updatedTime
        editedTime
        publishedTime
        savedTime
        links {
          url
          nodeType
          status
        }
        mainPageId
        pages {
          id
          title
          description
          archived
          path
          offline
          createdTime
          updatedTime
          editedTime
          previewUrl
          pageOrder
          currentSnapshotId
          publishedSnapshotId
          publishedTime
        }
        isTemplate
        source
        __typename
      }
      editors {
        user {
          id
          firstName
          lastName
          displayName
          profileImageUrl
          __typename
        }
        docId
        lastEdited
        __typename
      }
      publishedSnapshot {
        id
        content
      }
      previewUrl
      editedTime
      canonicalUrl
      links {
        url
        nodeType
        status
      }
      searchEngineIndexingAllowed
      __typename
    }
  }

  mutation PublishSite($id: ID!) {
    publishSite(id: $id) {
      ...SiteFragment
    }
  }

  mutation UnpublishSite($id: ID!) {
    unpublishSite(id: $id) {
      ...SiteFragment
    }
  }

  mutation PublishDoc($id: ID!) {
    publishDoc(id: $id) {
      id
      publishedTime
      publishedSnapshot {
        id
      }
    }
  }

  mutation VerifyDomain($id: ID!) {
    verifyDomain(id: $id) {
      id
      domains {
        id
        name
        status
      }
    }
  }

  mutation TransferDomain($id: ID!, $siteId: ID!) {
    transferDomain(id: $id, siteId: $siteId) {
      id
      siteId
      name
    }
  }

  mutation MakeCanonicalDomain($id: ID!) {
    makeCanonicalDomain(id: $id) {
      id
      domains {
        ...DefaultDomainsFields
      }
    }
  }

  query CheckDomain($name: String!) {
    checkDomain(name: $name) {
      ok
      dns {
        status
        errors {
          code
          message
        }
      }
      ssl {
        ok
        errors {
          code
          message
        }
      }
      http {
        ok
        errors {
          code
          message
        }
      }
      actions {
        code
        data
      }
    }
  }
`, i.f`
  fragment DocEditorsFields on DocEditor {
    user {
      id
      displayName
      email
      profileImageUrl
      deleted
    }
    lastEdited
  }
`;
  let d = i.f`
  fragment FileCollaboratorFields on FileCollaborator {
    user {
      id
      displayName
      email
      profileImageUrl
    }
    fileId
    permission
    guest
    accessLinkId
  }

  fragment FileInvitationsFields on FileInvitation {
    id
    fileId
    email
    permission
  }
`;
  i.f`
  fragment MinimalPageFields on Page {
    id
    title
    description
    archived
    path
    offline
    createdTime
    updatedTime
    editedTime
    titleEdited
    pathEdited
    previewUrl
    pageOrder
    currentSnapshotId
    publishedSnapshotId
    publishedTime
  }
`, i.f`
  fragment PageFields on Doc {
    id
    title
    titleEdited
    titleCard {
      id
      previewUrl
    }
    path
    previewUrl
    archived
    disabled
    createdTime
    updatedTime
    editedTime
    savedTime
    currentSnapshotId
    publishedSnapshotId
    publishedSnapshot {
      content
    }
    publishedTime
    source
    canvasCards
    generationTemplateDocId
    comments {
      ...CommentFields # defined in sections/docs/graphql.ts
    }
    reactions {
      ...ReactionFields # defined in sections/docs/graphql.ts
    }
    links {
      url
      status
    }
    editors {
      ...DocEditorsFields
    }
    createdBy {
      firstName
      displayName
      id
      email
      profileImageUrl
      deleted
    }
    docGenerateInput {
      id
      status
      settings
      docGeneration {
        id
        generationType
      }
    }
  }
`, i.f`
  fragment PageSubscriptionFields on DocSubscription {
    id
    title
    titleEdited
    titleCard {
      id
      previewUrl
    }
    archived
    updatedTime
    editedTime
    savedTime
    publishedTime
    editors {
      ...DocEditorsFields
    }
  }
`;
  let r = i.f`
  fragment AccessLinkFields on AccessLink {
    id
    docId
    fileId
    type
    permission
    token
    url
  }
`, l = i.f`
  fragment FileGrantFields on Grant {
    subjectType
    subjectId
    permission
    inherited
    user {
      displayName
      email
      profileImageUrl
    }
    group {
      id
      name
      memberCount
    }
    folder {
      id
      name
    }
  }
`;
  i.f`
  fragment FileFields on File {
    id
    canvasCards
    title
    titleEdited
    createdByHarnessSessionId
    previewUrl
    archived
    disabled
    theme {
      ...DefaultThemeFields
    }
    sourceTheme {
      ...SourceThemeFields
    }
    createdBy {
      id
      displayName
      email
      deleted
    }
    accessLinks {
      ...AccessLinkFields
    }
    collaborators {
      ...FileCollaboratorFields
    }
    invitations {
      ...FileInvitationsFields
    }
    fileUser {
      id
      fileId
      lastViewed
      lastEdited
      favorited
      editCount
    }
    site {
      id
      enabled
      archived
      hasCustomDomain
      currentDeployment {
        id
        deploymentTime
      }
      domains {
        ...DefaultDomainsFields
      }
    }
    createdTime
    updatedTime
    editedTime
    publishedTime
    savedTime
    mainPageId
    workspace {
      id
      name
      products
      createdTime
      gammaDataProcessingRole
      workspaceSettings {
        workspaceId
        sites
        accessLinks
        searchIndexing
        workspaceGuestInvites
        workspaceSharing
      }
    }
    workspaceAccess
    visibility
    permissions {
      ...FileGrantFields
    }
    accessRequest {
      ...MyAccessRequestFields
    }
    pages {
      ...MinimalPageFields
    }
    searchEngineIndexingEnabled
    isTemplate
    contentType
  }
`;
  let n = i.f`
  query GetFileVisibility($id: ID!) {
    file(id: $id) {
      id
      visibility
    }
  }
`;
  i.f`
  query GetFilePassword($id: ID!) {
    getFilePassword(id: $id)
  }
`, i.f`
  query GetFileFolder($id: ID!) {
    file(id: $id) {
      id
      hasFolder
      folder {
        id
        name
        myPermission
      }
    }
  }
`, i.f`
  query GetFilePageIds($id: ID!) {
    file(id: $id) {
      id
      archived
      pages {
        id
        archived
      }
    }
  }
`, i.f`
  subscription SubscribeToFile($id: ID!) {
    file(id: $id) {
      ... on FileSubscription {
        file {
          ...FileFields
        }
      }
    }
  }
`, i.f`
  mutation archiveFile($id: ID!) {
    archiveFile(id: $id) {
      id
      archived
    }
  }
`, i.f`
  mutation updateFileAccessLinks($id: ID!, $access: Permission) {
    updateFile(input: { id: $id, accessLinks: [{ permission: $access }] }) {
      id
      # The server recomputes this from the new ACL. Unselected, a card that
      # badges the file from it keeps the old value until its next fetch.
      visibility
      accessLinks {
        ...AccessLinkFields
      }
    }
  }
`, i.f`
  mutation updateFileWorkspaceAccess($id: ID!, $access: Permission) {
    updateFile(input: { id: $id, workspaceAccess: $access }) {
      id
      workspaceAccess
      visibility
    }
  }
`, i.f`
  mutation unarchiveFile($id: ID!) {
    unarchiveFile(id: $id) {
      id
      archived
    }
  }
`, i.f`
  mutation archiveFiles($ids: [ID!]!) {
    archiveFiles(ids: $ids)
  }
`, i.f`
  mutation unarchiveFiles($ids: [ID!]!) {
    unarchiveFiles(ids: $ids)
  }
`, i.f`
  mutation UpdateFileTitle($id: ID!, $title: String!, $titleEdited: Boolean) {
    updateFile(input: { id: $id, title: $title, titleEdited: $titleEdited }) {
      id
      title
      titleEdited
    }
  }
`, i.f`
  mutation UpdateFileTheme($id: ID!, $themeId: ID) {
    updateFile(input: { id: $id, themeId: $themeId }) {
      id
      theme {
        ...DefaultThemeFields
      }
    }
  }
`, i.f`
  mutation UpdateFileMainPage($fileId: ID!, $pageId: ID!) {
    updateFile(input: { id: $fileId, mainPageId: $pageId }) {
      id
      mainPageId
      pages {
        ...MinimalPageFields
      }
    }
  }
`, i.f`
  mutation UpdatePageTitle(
    $id: ID!
    $title: String!
    $titleEdited: Boolean
    $path: String
    $pathEdited: Boolean
  ) {
    updatePage(
      input: {
        id: $id
        title: $title
        titleEdited: $titleEdited
        path: $path
        pathEdited: $pathEdited
      }
    ) {
      id
      title
      path
      titleEdited
      pathEdited
      updatedTime
    }
  }
`, i.f`
  mutation UpdatePageDescription($id: ID!, $description: String!) {
    updatePage(input: { id: $id, description: $description }) {
      id
      description
      updatedTime
    }
  }
`, i.f`
  mutation UpdatePagePath($id: ID!, $path: String, $pathEdited: Boolean) {
    updatePage(input: { id: $id, path: $path, pathEdited: $pathEdited }) {
      id
      title
      path
      titleEdited
      pathEdited
      updatedTime
    }
  }
`, i.f`
  mutation UpdatePageOffline($id: ID!, $offline: Boolean!) {
    updatePage(input: { id: $id, offline: $offline }) {
      id
      offline
      updatedTime
    }
  }
`, i.f`
  mutation archivePage($id: ID!) {
    archivePage(id: $id) {
      id
      archived
    }
  }
`, i.f`
  mutation unarchivePage($id: ID!) {
    unarchivePage(id: $id) {
      id
      archived
    }
  }
`, i.f`
  mutation DeletePage($id: ID!) {
    deletePage(id: $id)
  }
`, i.f`
  mutation SetFilePassword($id: ID!, $password: String!) {
    setFilePassword(id: $id, password: $password) {
      id
      visibility
      accessLinks {
        ...AccessLinkFields
      }
    }
  }
`, i.f`
  mutation RemoveFilePassword($id: ID!) {
    removeFilePassword(id: $id) {
      id
      visibility
      accessLinks {
        ...AccessLinkFields
      }
    }
  }
`, i.f`
  mutation UpdateFileSearchIndexing($id: ID!, $enabled: Boolean!) {
    updateSearchEngineIndexing(fileId: $id, enable: $enabled) {
      id
      searchEngineIndexingEnabled
    }
  }
`, i.f`
  ${d}
  mutation AddFileCollaborators(
    $id: ID!
    $collaborators: [FileCollaboratorInput!]!
  ) {
    addFileCollaborators(fileId: $id, collaborators: $collaborators) {
      id
      visibility
      collaborators {
        ...FileCollaboratorFields
      }
      invitations {
        ...FileInvitationsFields
      }
    }
  }
`, i.f`
  ${d}
  mutation RemoveFileCollaborators(
    $id: ID!
    $collaborators: [FileCollaboratorRemovalInput!]!
  ) {
    removeFileCollaborators(fileId: $id, collaborators: $collaborators) {
      id
      visibility
      collaborators {
        ...FileCollaboratorFields
      }
      invitations {
        ...FileInvitationsFields
      }
    }
  }
`, i.f`
  mutation ModifyFilePermissions($input: ModifyFilePermissionsInput!) {
    modifyFilePermissions(input: $input) {
      id
      visibility
      permissions {
        ...FileGrantFields
      }
    }
  }
`, i.f`
  mutation EnablePublishing($id: ID!) {
    enablePublishing(id: $id) {
      id
      site {
        id
        enabled
      }
    }
  }
`, i.f`
  mutation DisablePublishing($id: ID!) {
    disablePublishing(id: $id) {
      id
      site {
        id
        enabled
      }
    }
  }
`, i.f`
  mutation DuplicatePage($duplicatePageInput: DuplicatePageInput!) {
    duplicatePage(input: $duplicatePageInput) {
      id
      title
    }
  }
`, i.f`
  mutation AddFileCollaboratorByAccessLink($fileId: ID!) {
    addFileCollaboratorByAccessLink(fileId: $fileId) {
      id
      collaborators {
        ...FileCollaboratorFields
      }
    }
  }
`, i.f`
  mutation FavoriteFile($id: ID!) {
    favoriteFile(id: $id) {
      id
      fileId
      lastViewed
      lastEdited
      favorited
    }
  }
`, i.f`
  mutation UnfavoriteFile($id: ID!) {
    unfavoriteFile(id: $id) {
      id
      fileId
      lastViewed
      lastEdited
      favorited
    }
  }
`, i.f`
  mutation DeleteFile($id: ID!) {
    deleteFile(id: $id)
  }
`, i.f`
  mutation deleteFiles($ids: [ID!]!) {
    deleteFiles(ids: $ids)
  }
`, i.f`
  fragment FileUserUpdate on File {
    fileUser {
      id
      fileId
      lastViewed
      lastEdited
      favorited
    }
  }
`, i.f`
  query GetCurrentPageForRemix($id: ID!) {
    currentPage(id: $id) {
      file {
        id
        title
        previewUrl
        isTemplate
      }
      page {
        id
        canvasCards
      }
    }
  }
`, i.f`
  query GetDocCanvasCards($id: ID!) {
    doc(id: $id) {
      id
      canvasCards
    }
  }
`;
  let o = i.f`
  mutation CreateFile($input: CreateFileInput!) {
    createFile(input: $input) {
      id
      pages {
        id
      }
    }
  }
`, c = i.f`
  ${s}
  fragment HomeFileFields on File {
    id
    canvasCards
    title
    mainPageId
    archived
    isTemplate
    createdTime
    updatedTime
    editedTime
    source
    contentType
    format
    cardDimensions
    previewUrl
    createdBy {
      profileImageUrl
      displayName
      id
      email
      deleted
    }
    fileUser {
      id
      lastViewed
      lastEdited
      favorited
    }
    workspace {
      id
      name
      createdTime
      gammaDataProcessingRole
      workspaceSettings {
        workspaceId
        sites
        accessLinks
        searchIndexing
        workspaceGuestInvites
        workspaceSharing
      }
    }
    workspaceAccess
    myPermission
    visibility
    hasFolder
    folder {
      id
      name
      myPermission
    }
    site {
      id
      name
      archived
      enabled
      faviconUrl
      hasCustomDomain
      previewUrl
      domains {
        ...DefaultDomainsFields
      }
    }
    collaborators {
      permission
      fileId
      user {
        id
      }
    }
    accessLinks {
      ...AccessLinkFields
    }
  }
`;
  i.f`
  mutation DuplicateFile($duplicateFileInput: DuplicateFileInput!) {
    duplicateFile(input: $duplicateFileInput) {
      # The dashboard splices the copy straight into its cached list, and a
      # row missing any field that list selects makes the whole list read as
      # incomplete. Returning the list's own fragment means the cache gets the
      # server's state rather than values inferred from the source.
      ...HomeFileFields
    }
  }
  ${c}
`, i.f`
  mutation ConvertFileToGamma5($input: ConvertFileToGamma5Input!) {
    convertFileToGamma5(input: $input) {
      id
      mainPageId
      isTemplate
      pages {
        id
        archived
      }
    }
  }
`, i.f`
  ${c}
  query GetFiles(
    $first: Int
    $after: String
    $workspaceId: ID
    $createdBy: ID
    $archived: Boolean
    $sortBy: FileSortOrder
    $isPrivate: Boolean
    $isApiGenerated: Boolean
    $isSite: Boolean
    $isTemplate: Boolean
  ) {
    files(
      first: $first
      after: $after
      workspaceId: $workspaceId
      createdBy: $createdBy
      archived: $archived
      sortBy: $sortBy
      isPrivate: $isPrivate
      isApiGenerated: $isApiGenerated
      isSite: $isSite
      isTemplate: $isTemplate
    ) {
      edges {
        node {
          ...HomeFileFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
`, i.f`
  ${c}
  query GetSharedFiles(
    $first: Int
    $after: String
    $archived: Boolean
    $sortBy: FileSortOrder
  ) {
    sharedFiles(
      first: $first
      after: $after
      archived: $archived
      sortBy: $sortBy
    ) {
      edges {
        node {
          ...HomeFileFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
`, i.f`
  ${c}
  query GetSharedWithYouFiles($workspaceId: ID!, $first: Int, $after: String) {
    sharedWithYouFiles(
      workspaceId: $workspaceId
      first: $first
      after: $after
    ) {
      edges {
        node {
          ...HomeFileFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
`, i.f`
  query GetFilePermission($id: ID!) {
    filePermission(id: $id) {
      fileId
      permission
    }
  }
`, i.f`
  ${d}
  ${r}
  ${l}
  fragment FileSharingFields on File {
    id
    workspaceAccess
    collaborators {
      ...FileCollaboratorFields
    }
    invitations {
      ...FileInvitationsFields
    }
    accessLinks {
      ...AccessLinkFields
    }
    permissions {
      ...FileGrantFields
    }
  }
`, i.f`
  ${c}
  query GetFile($id: ID!) {
    file(id: $id) {
      ...HomeFileFields
      titleEdited
      disabled
      permissions {
        ...FileGrantFields
      }
      savedTime
      publishedTime
      searchEngineIndexingEnabled
      isTemplate
      mainPageId
      pages {
        ...MinimalPageFields
      }
      theme {
        ...DefaultThemeFields
      }
      invitations {
        ...FileInvitationsFields
      }
      accessLinks {
        ...AccessLinkFields
      }
      collaborators {
        ...FileCollaboratorFields
      }
      workspace {
        id
        name
        products
        createdTime
        workspaceSettings {
          workspaceId
          sites
          accessLinks
          searchIndexing
          workspaceGuestInvites
        }
      }
    }
  }
`, i.f`
  query GetPage($id: ID!, $password: String) {
    currentPage(id: $id, password: $password) {
      file {
        id
      }
      page {
        ...PageFields
      }
    }
  }
`, i.f`
  query GetCurrentPage($id: ID!, $password: String) {
    currentPage(id: $id, password: $password) {
      slackEmbedViewerId
      file {
        ...FileFields
      }
      page {
        ...PageFields
      }
    }
  }
`, i.f`
  mutation ReorderPages($fileId: ID!, $pages: [ID!]!, $bounds: OrderBounds!) {
    reorderPages(input: { fileId: $fileId, pages: $pages, bounds: $bounds }) {
      id
      __typename
      pages {
        id
        pageOrder
      }
    }
  }
`, i.f`
  subscription SubscribeToPage($id: ID!) {
    doc(id: $id) {
      ... on DocSubscription {
        ...PageSubscriptionFields
      }

      ... on DocCommentsSubscription {
        id
        comments {
          ...CommentFields
        }
      }
      ... on DocReactionsSubscription {
        id
        reactions {
          ...ReactionFields
        }
      }
      ... on DocLinksSubscription {
        id
        links {
          url
          status
        }
      }
    }
  }
`, e.s(["f", 0, o, "I", 0, n], 50635);
}, 191019, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), a = e.i(555145), s = e.i(704077), d = e.i(588183), r = e.i(75495), l = e.i(575329), n = e.i(918228), o = e.i(887527), c = e.i(892194), u = e.i(358280), m = e.i(103104);
  e.s(["f", 0, ({ fileCount: e2, fileTitle: p, isLeavingFolder: f, isMoving: h, onCancel: g, onConfirm: v }) => {
    let F = (0, c.W)("gray.600", "gray.400");
    return (0, i.jsxs)(d.f, { children: [(0, i.jsx)(l.f, { children: 1 === e2 ? (0, i.jsx)(u.O, { id: "8JkPXY", values: { fileTitle: p } }) : (0, i.jsx)(u.O, { id: "CWLwPg", values: { fileCount: e2, GAMMA_ARTIFACT_PROPER_NOUN: m.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: m.H0 } }) }), (0, i.jsx)(s.f, { children: (0, i.jsxs)(n.f, { spacing: 2, children: [(0, i.jsx)(o.f, { children: (0, i.jsx)(u.O, { id: "-f9UIq", values: { fileCount: e2, GAMMA_ARTIFACT_PROPER_NOUN: m.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: m.H0 } }) }), f && (0, i.jsx)(o.f, { fontSize: "sm", color: F, children: (0, i.jsx)(u.O, { id: "G9Ga3C", values: { fileCount: e2, GAMMA_ARTIFACT_PROPER_NOUN: m.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: m.H0 } }) })] }) }), (0, i.jsx)(r.f, { children: (0, i.jsxs)(a.f, { spacing: 2, children: [(0, i.jsx)(t.f, { variant: "ghost", isDisabled: h, onClick: g, children: (0, i.jsx)(u.O, { id: "dEgA5A" }) }), (0, i.jsx)(t.f, { variant: "solid", isLoading: h, onClick: v, "data-testid": "move-to-folder-confirm", children: (0, i.jsx)(u.O, { id: "QWdKwH" }) })] }) })] });
  }]);
}, 222655, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(533879), a = e.i(98926), s = e.i(620020), d = e.i(358280), r = e.i(408122);
  e.i(185340);
  var l = e.i(957481), n = e.i(727961), o = e.i(976154), c = e.i(604486), u = e.i(482239), m = e.i(50635), p = e.i(103104);
  e.i(734710);
  var f = e.i(78387), h = e.i(468738);
  e.i(615835);
  var g = e.i(25747), v = e.i(176130);
  let F = (e2) => e2.myPermission === o.LF.Edit || e2.myPermission === o.LF.Manage, I = ({ file: e2, folder: i2 }) => !e2.archived && (null == e2.workspace || e2.workspace.id === i2.workspaceId) && !!F(i2) && (!e2.hasFolder || null != e2.folder && F(e2.folder)), b = ({ files: e2, fileTitle: t2, canManageFile: a2, folder: s2 }) => {
    if (a2 && e2.every((e3) => I({ file: e3, folder: s2 }))) return;
    let r2 = e2.length > 1, l2 = s2.name;
    return e2.some((e3) => e3.archived) ? r2 ? (0, i.jsx)(d.O, { id: "7gqGHn", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: p.H0 } }) : (0, i.jsx)(d.O, { id: "UhxSIh", values: { fileTitle: t2 } }) : e2.some((e3) => null != e3.workspace && e3.workspace.id !== s2.workspaceId) ? r2 ? (0, i.jsx)(d.O, { id: "OEiVb6", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: p.H0 } }) : (0, i.jsx)(d.O, { id: "KUA6Dr", values: { fileTitle: t2 } }) : F(s2) ? a2 ? r2 ? (0, i.jsx)(d.O, { id: "WZZoJV", values: { GAMMA_ARTIFACT_PROPER_NOUN: p.rS } }) : (0, i.jsx)(d.O, { id: "XBFONC", values: { fileTitle: t2 } }) : r2 ? (0, i.jsx)(d.O, { id: "iiOBPW", values: { GAMMA_ARTIFACT_PROPER_NOUN: p.rS } }) : (0, i.jsx)(d.O, { id: "I8on8W", values: { fileTitle: t2 } }) : (0, i.jsx)(d.O, { id: "xDidiF", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: p.H0, folderName: l2 } });
  }, $ = () => {
    let { user: e2 } = (0, g.G)(), i2 = (0, u.f)(n.SP, { fetchPolicy: "no-cache" });
    return async (t2) => {
      try {
        return (await Promise.all(t2.map((e3) => i2({ id: e3 })))).some(({ data: i3 }) => {
          let t3 = i3.folder?.permissions;
          return null == t3 || t3.some((i4) => i4.subjectType !== o.cN.User || i4.subjectId !== e2?.id);
        });
      } catch {
        return true;
      }
    };
  }, T = (e2, i2) => {
    for (let t2 of i2) e2.query({ query: m.I, variables: { id: t2 }, fetchPolicy: "network-only", returnPartialData: false }).catch(() => void 0);
  };
  e.s(["W", 0, (e2, i2) => e2.canManageFile && (e2.bulkFiles ?? [e2.file]).every((e3) => I({ file: e3, folder: i2 })), "_", 0, (e2, t2, a2) => null != a2 && null != e2.workspace && e2.workspace.id !== a2 ? (0, i.jsx)(d.O, { id: "Pt_rYF", values: { GAMMA_ARTIFACT_PROPER_NOUN: p.rS } }) : t2 ? !e2.hasFolder || null != e2.folder && F(e2.folder) ? void 0 : (0, i.jsx)(d.O, { id: "gZjoIT", values: { GAMMA_ARTIFACT_PROPER_NOUN: p.rS } }) : (0, i.jsx)(d.O, { id: "q6vJ_a", values: { GAMMA_ARTIFACT_PROPER_NOUN: p.rS } }), "R", 0, (e2, i2) => b({ files: e2.bulkFiles ?? [e2.file], fileTitle: (0, v.J)(e2.file.title), canManageFile: e2.canManageFile, folder: i2 }), "A", 0, b, "D", 0, () => {
    let e2 = $();
    return { canMoveChangeAccess: async ({ files: i2, folderId: t2 }) => !!i2.some((e3) => e3.hasFolder && !e3.folder) || e2([.../* @__PURE__ */ new Set([...t2 ? [t2] : [], ...i2.flatMap((e3) => e3.folder ? [e3.folder.id] : [])])]) };
  }, "P", 0, () => {
    let e2 = (0, s.f)(), i2 = (0, h.T)(), d2 = (0, a.f)(), [o2, { loading: u2 }] = (0, n.uG)();
    return { moveFilesToFolder: async ({ workspaceId: a2, fileIds: s2, folder: n2 }) => {
      let u3 = n2.name;
      try {
        await o2({ variables: { input: { workspaceId: a2, fileIds: s2, folderId: n2.id } }, refetchQueries: ["GetFolders", "GetFileFolder", "GetCurrentPage", "GetFile"], update: (e3) => {
          (0, c.A)(e3, s2, n2);
        } }), T(d2, s2);
      } catch (a3) {
        let i3 = a3 instanceof t.o && (0, l.P)(a3).includes("invalid_file_id");
        return e2({ title: 1 === s2.length ? r.X._({ id: "LtOh78", values: { folderName: u3 } }) : r.X._({ id: "TmT2Va", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: p.H0, folderName: u3 } }), description: i3 ? r.X._({ id: "OEiVb6", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: p.H0 } }) : void 0, status: "error", duration: 5e3, position: "top" }), false;
      }
      for (let e3 of s2) i2?.track(f.o.FOLDERS_GAMMA_MOVED, { workspace_id: a2, file_id: e3, folder_id: n2.id });
      return e2({ title: 1 === s2.length ? r.X._({ id: "TJzpeu", values: { folderName: u3 } }) : r.X._({ id: "iUffMe", values: { 0: s2.length, GAMMA_ARTIFACT_PROPER_NOUN: p.rS, folderName: u3, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: p.H0 } }), status: "success", duration: 3e3, position: "top", isClosable: true }), true;
    }, isMoving: u2 };
  }, "h", 0, () => {
    let e2 = $();
    return { canRemoveChangeAccess: ({ folderId: i2 }) => e2([i2]) };
  }, "V", 0, () => {
    let e2 = (0, s.f)(), i2 = (0, h.T)(), t2 = (0, a.f)(), [d2, { loading: l2 }] = (0, n.uG)();
    return { removeFilesFromFolder: async ({ workspaceId: a2, fileIds: s2 }) => {
      try {
        await d2({ variables: { input: { workspaceId: a2, fileIds: s2 } }, refetchQueries: ["GetFolders", "GetFileFolder", "GetCurrentPage", "GetFile"], update: (e3) => {
          (0, c.A)(e3, s2, null);
        } }), T(t2, s2);
      } catch {
        return e2({ title: r.X._({ id: "BcsYbt" }), status: "error", duration: 3e3, position: "top" }), false;
      }
      for (let e3 of s2) i2?.track(f.o.FOLDERS_GAMMA_REMOVED, { workspace_id: a2, file_id: e3 });
      return e2({ title: 1 === s2.length ? r.X._({ id: "653ByO" }) : r.X._({ id: "wyVdBk", values: { 0: s2.length, GAMMA_ARTIFACT_PROPER_NOUN: p.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: p.H0 } }), status: "success", duration: 3e3, position: "top" }), true;
    }, isRemoving: l2 };
  }]);
}, 210406, 716004, 50219, 852888, 882167, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(555145), a = e.i(864860), s = e.i(7820), d = e.i(887527);
  e.i(828525);
  var r = e.i(315261), l = e.i(358280), n = e.i(408122), o = e.i(191788);
  e.i(144786);
  var c = e.i(849187), u = e.i(103104), m = e.i(792565);
  e.s(["u", 0, function({ checked: e2, onChange: c2 }) {
    let m2 = (0, o.useId)();
    return void 0 === e2 ? null : (0, i.jsxs)(t.f, { w: "100%", children: [(0, i.jsx)(d.f, { as: "label", htmlFor: m2, children: (0, i.jsx)(l.O, { id: "DWevCM" }) }), (0, i.jsx)(r.f, { label: n.X._({ id: "P-rhBb", values: { POWERPOINT_PROPER_NOUN: u.Nm } }) }), (0, i.jsx)(a.f, {}), (0, i.jsx)(s.f, { id: m2, isChecked: e2, onChange: (e3) => c2(e3.target.checked) })] });
  }, "S", 0, function() {
    let e2 = (0, c.S)("pptxNativeCharts"), [i2, t2] = (0, m.j)("exportPptxNativeCharts", true);
    return [e2 ? i2 : void 0, t2];
  }], 210406);
  var p = e.i(428683), f = e.i(969641), h = e.i(613616), g = e.i(676828), v = e.i(775493), F = e.i(704077), I = e.i(112010), b = e.i(588183), $ = e.i(751827), T = e.i(918228), _ = e.i(892194), y = e.i(654656), P = e.i(524473), D = e.i(541075), x = e.i(534904);
  e.i(832019);
  var A = e.i(736386);
  e.i(734710);
  var w = e.i(78387);
  let C = ({ showBadge: e2, label: t2 }) => {
    let a2 = (0, _.W)("white", "gray.700"), s2 = (0, _.W)("blackAlpha.200", "whiteAlpha.200"), r2 = (0, _.W)("gray.200", "gray.500"), n2 = (0, _.W)("gray.300", "gray.400"), o2 = (0, _.W)("gray.600", "gray.400");
    return (0, i.jsxs)(y.f, { spacing: 2, flex: 1, children: [(0, i.jsxs)(p.f, { bg: a2, borderWidth: "1px", borderColor: s2, borderRadius: "lg", w: "100%", h: "120px", position: "relative", overflow: "hidden", p: 4, shadow: "sm", children: [(0, i.jsx)(p.f, { bg: n2, h: "10px", w: "60%", borderRadius: "sm", mb: 2 }), (0, i.jsx)(p.f, { bg: r2, h: "6px", w: "80%", borderRadius: "sm", mb: 1.5 }), (0, i.jsx)(p.f, { bg: r2, h: "6px", w: "70%", borderRadius: "sm", mb: 1.5 }), (0, i.jsx)(p.f, { bg: r2, h: "6px", w: "50%", borderRadius: "sm" }), e2 && (0, i.jsx)(h.f, { position: "absolute", bottom: 2, insetEnd: 2, bg: "blue.950", color: "white", fontSize: "2xs", px: 2, py: 0.5, borderRadius: "sm", alignItems: "center", gap: 1, children: (0, i.jsx)(d.f, { fontWeight: "medium", letterSpacing: "tight", children: (0, i.jsx)(l.O, { id: "vo61Ld", values: { GAMMA_PROPER_NOUN: u.Wk } }) }) })] }), (0, i.jsx)(p.f, { fontSize: "xs", fontWeight: "medium", color: o2, children: t2 })] });
  };
  e.s(["f", 0, ({ isOpen: e2, onClose: a2, formatLabel: s2 }) => {
    let { openUpsellModal: r2 } = (0, A.l)(), n2 = (0, _.W)("linear-gradient(to bottom, var(--chakra-colors-purple-50), var(--chakra-colors-white))", "linear-gradient(to bottom, #2d2545, #1e1a2e)"), o2 = (0, _.W)("blue.950", "blue.50"), c2 = (0, _.W)("gray.900", "gray.200"), m2 = (0, _.W)("gray.400", "gray.500");
    return (0, i.jsxs)(v.n, { isOpen: e2, onClose: a2, size: "md", children: [(0, i.jsx)($.f, {}), (0, i.jsxs)(b.f, { borderRadius: "xl", background: n2, overflow: "hidden", children: [(0, i.jsx)(I.f, {}), (0, i.jsx)(F.f, { px: 6, pt: 6, pb: 6, children: (0, i.jsxs)(T.f, { spacing: 5, children: [(0, i.jsxs)(T.f, { spacing: 2, children: [(0, i.jsx)(g.f, { as: "h2", size: "md", fontWeight: 600, color: o2, children: (0, i.jsx)(l.O, { id: "5U3SD1", values: { formatLabel: s2 } }) }), (0, i.jsx)(d.f, { fontSize: "sm", fontWeight: 500, color: c2, children: (0, i.jsx)(l.O, { id: "eBqY4U", values: { GAMMA_PROPER_NOUN: u.Wk } }) })] }), (0, i.jsxs)(t.f, { spacing: 3, justify: "center", align: "start", children: [(0, i.jsx)(C, { showBadge: true, label: (0, i.jsx)(i.Fragment, { children: u.$b }) }), (0, i.jsx)(h.f, { alignSelf: "center", color: m2, pt: 2, children: (0, i.jsx)(D.f, { icon: P.t6 }) }), (0, i.jsx)(C, { showBadge: false, label: (0, i.jsxs)(t.f, { spacing: 1, children: [(0, i.jsx)(d.f, { as: "span", children: u.cb }), (0, i.jsx)(x.D, { product: "plus" })] }) })] }), (0, i.jsxs)(T.f, { spacing: 4, children: [(0, i.jsx)(f.f, { variant: "solid", onClick: () => {
      a2(), r2({ segmentEvent: w.o.GAMMA_PRO_UPSELL_EXPORT_BADGE_INTERSTITIAL, upsellLocation: "exportBadgeInterstitial", targetFeature: "hide_gamma_badge" });
    }, children: (0, i.jsx)(l.O, { id: "zHKio2" }) }), (0, i.jsx)(f.f, { variant: "link", size: "sm", onClick: a2, children: (0, i.jsx)(l.O, { id: "1QfxQT" }) })] })] }) })] })] });
  }], 716004);
  var k = e.i(40317), j = e.i(404529), S = e.i(531768), R = e.i(418755), O = e.i(551880), E = e.i(650292);
  e.s(["f", 0, ({ variant: e2 }) => {
    let t2 = (0, R.g)(O.CM);
    return (0, i.jsxs)(k.f, { status: "warning", borderRadius: "md", children: [(0, i.jsx)(S.f, {}), (0, i.jsx)(j.f, { fontSize: "sm", children: "allCards" === e2 ? "slide" === t2 ? (0, i.jsx)(l.O, { id: "SJ_WZK", values: { PPTX_EXPORT_CARD_LIMIT: E.g } }) : (0, i.jsx)(l.O, { id: "-B0wqD", values: { PPTX_EXPORT_CARD_LIMIT: E.g } }) : "slide" === t2 ? (0, i.jsx)(l.O, { id: "aoQc8P", values: { PPTX_EXPORT_CARD_LIMIT: E.g } }) : (0, i.jsx)(l.O, { id: "nBEfwu", values: { PPTX_EXPORT_CARD_LIMIT: E.g } }) })] });
  }], 50219);
  var U = e.i(406112), G = e.i(180939), M = e.i(468738);
  e.i(615835);
  var N = e.i(994633), L = e.i(25747), B = e.i(907839);
  let X = ["pdf", "pptx"];
  e.s(["f", 0, ({ format: e2, fileWorkspace: i2 }) => {
    let t2 = (0, c.S)("exportBadgeUpsell"), a2 = (0, G.r)(i2), s2 = (0, N.r)("admin", i2), { currentWorkspace: d2 } = (0, L.G)(), r2 = !!i2?.id && d2?.id === i2.id, l2 = (0, M.T)(), n2 = t2 && false === a2 && s2 && r2 && X.includes(e2), [u2, p2] = (0, m.j)(B.f.exportBadgeUpsellAttempts, 0), { isOpen: f2, onOpen: h2, onClose: g2 } = (0, U.f)(), v2 = (0, o.useCallback)(() => {
      if (!n2) return;
      let i3 = u2 + 1;
      p2(i3), 2 === i3 && (l2?.track(w.o.EXPORT_BADGE_INTERSTITIAL_VIEWED, { format: e2, upsellLocation: "exportBadgeInterstitial" }), h2());
    }, [n2, u2, p2, l2, e2, h2]);
    return { isEligibleForBadgeUpsell: n2, isUpsellOpen: f2, onUpsellClose: g2, handleExportAttempt: v2 };
  }], 852888), e.i(75524);
  var W = e.i(353865);
  e.s(["f", 0, (e2) => {
    let i2 = e2?.state.doc;
    return (0, o.useMemo)(() => {
      if (!i2) return false;
      let e3 = i2.firstChild;
      if (!e3) return false;
      let t2 = 0;
      return e3.forEach((e4) => {
        (0, W.U)(e4) && t2++;
      }), t2 > E.g;
    }, [i2]);
  }], 882167);
}, 505319, 781332, 698282, (e) => {
  "use strict";
  var i = e.i(408122);
  e.i(21676);
  var t = e.i(976154);
  let a = (e2) => {
    switch (e2) {
      case t.LF.Manage:
        return i.X._({ id: "faIzyA" });
      case t.LF.Edit:
        return i.X._({ id: "URPLGF" });
      case t.LF.Comment:
        return i.X._({ id: "zwtxy4" });
      case t.LF.View:
        return i.X._({ id: "oDSmGs" });
    }
  }, s = (e2) => {
    let t2 = a(e2);
    return i.X._({ id: "Y3iard", values: { ability: t2 } });
  }, d = (e2) => {
    if ("workspace" === e2.via) return i.X._({ id: "Dzgkan" });
    if (!e2.folderName) return i.X._({ id: "j04Oj0" });
    let t2 = e2.folderName;
    return i.X._({ id: "tNQkPc", values: { folderName: t2 } });
  }, r = (e2) => "onlyManager" === e2 ? i.X._({ id: "0q0LJR" }) : i.X._({ id: "LHMpn_" });
  e.s(["Y", 0, (e2, t2) => {
    let s2 = a(t2.permission), r2 = d(t2);
    return i.X._({ id: "z5nphN", values: { personName: e2, ability: s2, accessSource: r2 } });
  }, "$", 0, (e2) => {
    if (e2 instanceof Error) return e2.message.includes("Grant Full Access to a workspace member first") ? r("onlyWorkspaceManager") : e2.message;
  }, "B", 0, () => i.X._({ id: "lzunG0" }), "f", 0, (e2) => {
    let a2 = ((e3) => {
      switch (e3) {
        case t.LF.Manage:
          return i.X._({ id: "qHjP39" });
        case t.LF.Edit:
          return i.X._({ id: "x-iy-T" });
        case t.LF.Comment:
          return i.X._({ id: "Zy-AQz" });
        case t.LF.View:
          return i.X._({ id: "ihPQra" });
      }
    })(e2.permission), s2 = d(e2);
    return `${a2} ${s2}`;
  }, "m", 0, (e2) => {
    let t2;
    return "workspace" === e2.via ? s(e2.permission) : (t2 = a(e2.permission), i.X._({ id: "RQRZL7", values: { ability: t2 } }));
  }, "F", 0, s, "R", 0, r, "P", 0, (e2, t2) => {
    let s2 = a(t2.permission), r2 = d(t2);
    return i.X._({ id: "REWKNd", values: { personName: e2, ability: s2, accessSource: r2 } });
  }], 505319);
  var l = e.i(391398), n = e.i(718899), o = e.i(854097);
  e.s(["f", 0, ({ file: e2, inheritedPermission: i2, disabledOptions: t2 = [], ...a2 }) => (0, l.jsx)(n.y, { ...a2, disabledOptions: [...t2, ...(0, o.N)(e2?.contentType, i2)], descriptions: (0, o.a)(e2?.contentType) })], 781332);
  var c = e.i(555145), u = e.i(918228), m = e.i(887527), p = e.i(358280), f = e.i(191788);
  e.i(185340);
  var h = e.i(727961), g = e.i(264714), v = e.i(611637);
  let F = (e2, i2) => {
    let t2 = new Set(i2);
    return (e2?.search ?? []).filter((e3) => "Group" === e3.__typename && !t2.has(e3.id));
  };
  e.s(["f", 0, ({ group: e2, truncate: i2 = false }) => (0, l.jsxs)(c.f, { spacing: 3, minW: i2 ? 0 : void 0, children: [(0, l.jsx)(v.f, { icon: g.X }), (0, l.jsxs)(u.f, { spacing: 0, textAlign: "start", minW: i2 ? 0 : void 0, children: [(0, l.jsx)(m.f, { noOfLines: i2 ? 1 : void 0, wordBreak: i2 ? "break-all" : void 0, children: e2.name }), (0, l.jsx)(m.f, { fontSize: "xs", color: "gray.600", children: (0, l.jsx)(p.O, { id: "pkIIls", values: { 0: e2.memberCount ?? 0 } }) })] })] }), "i", 0, ({ query: e2, workspaceId: i2, excludedGroupIds: t2, skip: a2 = false }) => {
    let { data: s2, previousData: d2, loading: r2 } = (0, h.jU)({ variables: { query: e2, workspaceId: i2 }, skip: a2 });
    return { groups: (0, f.useMemo)(() => F(s2, t2), [s2, t2]), previousGroups: (0, f.useMemo)(() => F(d2, t2), [d2, t2]), loading: r2 };
  }], 698282);
}, 673707, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), a = e.i(969641), s = e.i(53158), d = e.i(721455), r = e.i(148318), l = e.i(932786), n = e.i(285042), o = e.i(704273), c = e.i(935020), u = e.i(918228), m = e.i(887527), p = e.i(892194), f = e.i(524473), h = e.i(541075);
  e.i(828525);
  var g = e.i(896620), v = e.i(408122), F = e.i(203828), I = e.i(25747), b = e.i(718899), $ = e.i(933278), T = e.i(854097);
  let _ = ({ request: { pendingRequest: e2, deniedRequest: T2, requestAccess: _2, isRequesting: y }, currentPermission: P, buttonProps: D, fixedPermission: x, iconOnly: A = false, fullWidth: w = false, descriptions: C = b.b, disabledOptions: k = [] }) => {
    let { userStatus: j } = (0, I.G)(), { push: S } = (0, F.useRouter)(), R = (0, p.W)("gray.200", "gray.700"), O = (0, p.W)("gray.700", "gray.200"), E = (0, $.S)(P);
    if (0 === E.length) return null;
    let U = (e3) => w ? (0, i.jsx)(s.f, { size: 10, bg: R, color: O, children: (0, i.jsx)(h.f, { icon: e3 }) }) : (0, i.jsx)(h.f, { icon: e3 }), G = U(f.md), M = { variant: "ghost", size: "sm", ...A ? { padding: 0 } : { leftIcon: G }, ...w ? { width: "100%", size: "md", height: "auto", paddingInline: 0, iconSpacing: 2, fontWeight: "normal", color: "inherit" } : {}, ...D }, N = (e3) => A ? G : w ? (0, i.jsx)(t.f, { as: "span", display: "block", textAlign: "start", children: e3 }) : e3;
    if ("loggedOut" === j) {
      let e3 = v.X._({ id: "TzV2Jt" });
      return (0, i.jsx)(a.f, { ...M, "aria-label": e3, onClick: () => S(`/signin?redirect_to=${encodeURIComponent(window.location.href)}`), "data-testid": "request-access-signin", children: N(e3) });
    }
    if (e2) {
      let t2 = b.b[e2.permission].title(), s2 = U(f.Ld), d2 = v.X._({ id: "1RVBJe" });
      return (0, i.jsx)(g.f, { label: v.X._({ id: "I6lTNq", values: { pendingLevel: t2 } }), placement: "bottom", children: (0, i.jsx)(a.f, { ...M, ...A ? {} : { leftIcon: s2 }, "aria-label": d2, isDisabled: true, "data-testid": "request-access-pending", children: A ? s2 : N(d2) }) });
    }
    let L = T2 ? v.X._({ id: "45F42e" }) : v.X._({ id: "6UU85f" });
    if (x) return (0, i.jsx)(a.f, { ...M, "aria-label": L, isLoading: y, onClick: () => _2(x), "data-testid": "request-access-button", children: N(L) });
    let B = T2 ? C[T2.permission].title() : null;
    return (0, i.jsxs)(d.k, { isLazy: true, strategy: "fixed", children: [(0, i.jsx)(r.f, { as: a.f, ...M, "aria-label": L, rightIcon: A ? void 0 : (0, i.jsx)(h.f, { icon: f.dH }), isDisabled: y, "data-testid": "request-access-menu", children: N(L) }), (0, i.jsx)(c.f, { children: (0, i.jsx)(o.f, { zIndex: "modalPopover", textAlign: "start", children: (0, i.jsx)(l.f, { title: B ? v.X._({ id: "BoOSwx", values: { deniedLevel: B } }) : v.X._({ id: "OlFf9i" }), children: E.map((e3) => {
      let t2 = k.find((i2) => i2.permission === e3)?.reason;
      return (0, i.jsx)(g.f, { label: t2, "aria-label": t2, isDisabled: !t2, allowMobileTouch: !!t2, placement: "right", children: (0, i.jsx)(n.f, { alignItems: "start", isDisabled: !!t2, isFocusable: !!t2, onClick: t2 ? void 0 : () => _2(e3), "data-testid": `request-access-${e3}`, children: (0, i.jsxs)(u.f, { spacing: 0, children: [(0, i.jsx)(m.f, { children: C[e3].title() }), (0, i.jsx)(m.f, { fontSize: "sm", color: "gray.500", children: C[e3].description() })] }) }) }, e3);
    }) }) }) })] });
  };
  e.s(["D", 0, _, "s", 0, ({ file: e2, source: t2, ...a2 }) => {
    let s2 = (0, $.z)({ file: e2, source: t2 });
    return e2.archived ? null : (0, i.jsx)(_, { request: s2, descriptions: (0, T.a)(e2.contentType), disabledOptions: (0, T.N)(e2.contentType), ...a2 });
  }]);
}, 179261, (e) => {
  "use strict";
  var i = e.i(892194), t = e.i(620020), a = e.i(408122), s = e.i(191788);
  e.i(185340);
  var d = e.i(727961), r = e.i(976154);
  e.i(989619);
  var l = e.i(180939);
  e.i(734710);
  var n = e.i(78387), o = e.i(468738), c = e.i(608810), u = e.i(854097);
  let m = (e2, i2) => ({ __typename: "FileCollaborator", fileId: i2, permission: e2.permission, guest: e2.guest ?? false, accessLinkId: e2.accessLinkId, user: (0, c.f)(e2.user) });
  e.s(["b", 0, () => {
    let [e2, { loading: i2 }] = (0, d.dg)(), [t2, { loading: a2 }] = (0, d.pt)();
    return { addCollaborators: (0, s.useCallback)((i3, t3) => {
      let a3 = /* @__PURE__ */ new Map(), s2 = /* @__PURE__ */ new Map();
      for (let e3 of t3) "id" in e3 ? a3.set(e3.id, e3) : s2.set(e3.email, e3.permission);
      let d2 = t3.map((e3) => "id" in e3 ? { userId: e3.id, permission: e3.permission } : { email: e3.email, permission: e3.permission });
      return e2({ variables: { id: i3.id, collaborators: d2 }, optimisticResponse: { addFileCollaborators: { id: i3.id, __typename: "File", visibility: i3.visibility ?? void 0, collaborators: [...i3.collaborators.map((e3) => {
        let t4 = a3.get(e3.user.id);
        return t4 ? (a3.delete(e3.user.id), { ...m(e3, i3.id), permission: t4.permission }) : m(e3, i3.id);
      }), ...[...a3.values()].map((e3) => ({ __typename: "FileCollaborator", fileId: i3.id, permission: e3.permission, guest: e3.guest ?? false, accessLinkId: void 0, user: { __typename: "User", id: e3.id, displayName: e3.displayName ?? void 0, email: e3.email ?? void 0, profileImageUrl: e3.profileImageUrl ?? void 0 } }))], invitations: [...i3.invitations.map((e3) => {
        let i4 = s2.get(e3.email);
        return i4 ? (s2.delete(e3.email), { ...e3, __typename: "FileInvitation", permission: i4 }) : { ...e3, __typename: "FileInvitation" };
      }), ...[...s2.entries()].map(([e3, t4]) => ({ __typename: "FileInvitation", id: `__tmp:${Math.random().toString()}`, fileId: i3.id, email: e3, permission: t4 }))] } } });
    }, [e2]), removeCollaborators: (0, s.useCallback)((e3, i3) => {
      let a3 = /* @__PURE__ */ new Set(), s2 = /* @__PURE__ */ new Set();
      for (let e4 of i3) "userId" in e4 ? a3.add(e4.userId) : s2.add(e4.email);
      return t2({ variables: { id: e3.id, collaborators: i3 }, optimisticResponse: { removeFileCollaborators: { id: e3.id, __typename: "File", visibility: e3.visibility ?? void 0, collaborators: e3.collaborators.filter((e4) => !a3.has(e4.user.id)).map((i4) => m(i4, e3.id)), invitations: e3.invitations.filter((e4) => !s2.has(e4.email)).map((e4) => ({ ...e4, __typename: "FileInvitation" })) } } });
    }, [t2]), loading: i2 || a2 };
  }, "c", 0, () => {
    let e2 = (0, o.T)(), [i2, { loading: t2 }] = (0, d.e2)(), a2 = (0, s.useCallback)((e3, t3, a3) => i2({ variables: { input: { fileId: e3.id, add: t3.map((e4) => ({ subjectType: r.cN.Group, subjectId: e4, permission: a3 })) } } }), [i2]), l2 = (0, s.useCallback)(async (i3, t3, s2) => {
      let d2 = await a2(i3, t3, s2);
      for (let a3 of t3) e2?.track(n.o.SHARING_GROUP_ADDED, { workspace_id: i3.workspace?.id, resource_type: "gamma", resource_id: i3.id, group_id: a3, permission: s2 });
      return d2;
    }, [e2, a2]);
    return { setGroupPermissions: a2, addGroups: l2, removeGroup: (0, s.useCallback)(async (t3, a3) => {
      let s2 = await i2({ variables: { input: { fileId: t3.id, remove: [{ subjectType: r.cN.Group, subjectId: a3 }] } } });
      return e2?.track(n.o.SHARING_GROUP_REMOVED, { workspace_id: t3.workspace?.id, resource_type: "gamma", resource_id: t3.id, group_id: a3 }), s2;
    }, [e2, i2]), loading: t2 };
  }, "f", 0, ({ file: e2, pageId: i2, onPasswordSaved: r2, onPasswordRemoved: l2 }) => {
    let c2 = (0, o.T)(), m2 = (0, t.f)(), p = (0, u.R)(e2), [f, h] = (0, s.useState)(""), [g, v] = (0, s.useState)(""), [F, I] = (0, s.useState)(false), [b, { loading: $, data: T }] = (0, d.Ta)(), [_, { loading: y }] = (0, d.zO)(), [P, { loading: D }] = (0, d.A_)(), x = T?.getFilePassword;
    (0, s.useEffect)(() => {
      e2?.id && p && b({ variables: { id: e2.id }, fetchPolicy: "network-only", nextFetchPolicy: "network-only" });
    }, [p, e2?.id, b]), (0, s.useEffect)(() => {
      h(x ?? "");
    }, [x]), (0, s.useEffect)(() => {
      p || I(false);
    }, [p]);
    let A = (0, s.useCallback)(() => {
      v("");
    }, []), w = (0, s.useCallback)(async () => {
      if (e2) {
        if (f.length < 4 || f.length > 64) return void v(a.X._({ id: "S04MAD", values: { MIN_PASSWORD_LENGTH: 4, MAX_PASSWORD_LENGTH: 64 } }));
        await _({ variables: { id: e2.id, password: f }, refetchQueries: ["GetFilePassword"], awaitRefetchQueries: true }), c2?.track(n.o.DOC_PASSWORD_ENABLED, { doc_id: i2, file_id: e2.id }), m2({ title: a.X._({ id: "7ssMmF" }), status: "success", duration: 3e3, isClosable: true, position: "top" }), r2?.();
      }
    }, [e2, f, _, c2, i2, m2, r2]), C = (0, s.useCallback)(async () => {
      e2 && (await P({ variables: { id: e2.id }, refetchQueries: ["GetFilePassword"] }), c2?.track(n.o.DOC_PASSWORD_DISABLED, { doc_id: i2, file_id: e2.id }), m2({ title: a.X._({ id: "UbegbY" }), status: "info", duration: 3e3, isClosable: true, position: "top" }), h(""), I(false), l2?.());
    }, [e2, P, c2, i2, m2, l2]);
    return { hasPassword: p, passwordValue: f, setPasswordValue: h, storedPassword: x, isSettingPassword: F, setIsSettingPassword: I, errorMessage: g, clearError: A, savePassword: w, removePassword: C, isLoading: $ || y || D, isGettingPassword: $, isSavingPassword: y, isRemovingPassword: D, isSaveDisabled: f === x };
  }, "N", 0, (e2) => {
    let i2 = e2.pages, t2 = e2.archivedPages, [a2, d2] = (0, s.useMemo)(() => {
      let e3 = new Set(t2);
      return i2.reduce((i3, t3) => (e3.has(t3) || i3[+t3.offline].push(t3), i3), [[], []]);
    }, [i2, t2]);
    return { online: a2, offline: d2 };
  }, "j", 0, ({ file: e2 }) => {
    let i2 = (0, u.R)(e2), t2 = !!e2?.searchEngineIndexingEnabled, a2 = (0, l.m)("password_protected_docs", e2?.workspace), s2 = (0, l.m)("search_engine_indexing", e2?.workspace), d2 = !e2 || !!e2.site?.enabled && !i2;
    return { hasPassword: i2, hasSearchIndex: t2, canSetPassword: a2, canEnableIndexing: s2, hidePassword: d2 };
  }, "k", 0, () => ({ bg: (0, i.W)("gray.50", "gray.800") }), "y", 0, function(e2) {
    let [i2, { loading: t2, data: a2, refetch: r2 }] = (0, d.m3)(), l2 = e2?.site?.id;
    return (0, s.useEffect)(() => {
      l2 && i2({ variables: { id: l2 } });
    }, [l2, i2]), { site: a2?.site, loading: t2, refetch: r2 };
  }]);
}, 179712, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(156518), a = e.i(524473), s = e.i(541075), d = e.i(358280);
  e.s(["f", 0, () => (0, i.jsxs)(t.E, { size: "sm", colorScheme: "gray", flexShrink: 0, ps: "1.5", transform: "translateY(-1px)", children: [(0, i.jsx)(t.l, { boxSize: "10px", me: "1.5", as: s.f, icon: a.L }), (0, i.jsx)(t.w, { transform: "translateY(1px)", children: (0, i.jsx)(d.O, { id: "O1wAlQ" }) })] })]);
}, 317495, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(44875), a = e.i(827546), s = e.i(903657), d = e.i(813254), r = e.i(138922), l = e.i(969641), n = e.i(335799), o = e.i(358280), c = e.i(191788);
  e.s(["f", 0, ({ isOpen: e2, isLoading: u = false, onClose: m, onConfirm: p, children: f, confirmTestId: h }) => {
    let g = (0, c.useRef)(null);
    return (0, i.jsx)(t.m, { isOpen: e2, leastDestructiveRef: g, onClose: m, children: (0, i.jsx)(r.f, { children: (0, i.jsxs)(t.B, { children: [(0, i.jsx)(d.f, { children: (0, i.jsx)(o.O, { id: "l3VJC_" }) }), (0, i.jsx)(a.f, { children: f }), (0, i.jsx)(s.f, { children: (0, i.jsxs)(n.f, { spacing: 4, children: [(0, i.jsx)(l.f, { ref: g, onClick: m, children: (0, i.jsx)(o.O, { id: "dEgA5A" }) }), (0, i.jsx)(l.f, { variant: "hazardous", isLoading: u, onClick: p, "data-testid": h, children: (0, i.jsx)(o.O, { id: "8yfgyY" }) })] }) })] }) }) });
  }]);
}, 252100, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), a = e.i(306841), s = e.i(977790), d = e.i(891494), r = e.i(882255), l = e.i(654949), n = e.i(50034), o = e.i(887527), c = e.i(892194), u = e.i(524473), m = e.i(541075);
  e.i(828525);
  var p = e.i(896620), f = e.i(358280), h = e.i(103104), g = e.i(47735);
  e.i(615835);
  var v = e.i(994633), F = e.i(354641), I = e.i(869557), b = e.i(905377);
  e.s(["f", 0, ({ email: e2, name: $, workspaceName: T, workspaceId: _ }) => {
    let y = (0, v.X)(), P = (0, I.f)(_), D = (0, b.C)(P), x = (0, b.O)(e2, D, (0, b.W)(P)), { onOpen: A, onClose: w, isOpen: C } = (0, g.f)({ id: "invite-guest-to-workspace" }), k = (0, c.W)(false, true), j = k ? "gray.800" : void 0, S = k ? "white" : void 0, R = k ? "gray.600" : void 0, O = k ? "var(--chakra-colors-gray-600)" : void 0;
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(a.f, { closeOnBlur: true, children: ({ onClose: e3 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(t.f, { leftIcon: (0, i.jsx)(m.f, { icon: u.L }), size: "xs", colorScheme: "gray", me: 1, px: 2, h: "auto", py: 1, children: (0, i.jsx)(f.O, { id: "O1wAlQ" }) }) }), (0, i.jsxs)(r.f, { color: S, bgColor: j, borderColor: R, children: [(0, i.jsx)(s.f, { bgColor: j, sx: O && { "--popper-arrow-shadow-color": O } }), (0, i.jsx)(l.f, { fontWeight: "bold", borderColor: R, children: (0, i.jsx)(f.O, { id: "XYV7FR" }) }), (0, i.jsxs)(d.f, { children: [(0, i.jsx)(o.f, { fontSize: "sm", children: (0, i.jsx)(f.O, { id: "hJZ5XP", values: { name: $, workspaceName: T, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: h.H0 } }) }), (0, i.jsx)(p.f, { isDisabled: y && !x, label: y ? (0, i.jsx)(f.O, { id: "oRQzuO" }) : (0, i.jsx)(f.O, { id: "kPU6O6" }), children: (0, i.jsx)(t.f, { isDisabled: !y || x, w: "100%", mt: 2, onClick: () => {
      A(), e3();
    }, children: (0, i.jsx)(f.O, { id: "qVqqmP" }) }) })] })] })] }) }), P && (0, i.jsx)(F.f, { isOpen: C, onClose: w, workspace: P, canManageWorkspace: y, initialInvites: e2 ? [{ email: e2 }] : void 0 })] });
  }]);
}, 402429, (e) => {
  "use strict";
  var i = e.i(533879), t = e.i(408122), a = e.i(490091), s = e.i(957481);
  let d = (e2) => e2.trim().toLowerCase(), r = (e2, i2) => !!e2 && !!i2 && d(e2) === d(i2);
  e.s(["J", 0, (e2) => new Set(e2.map((e3) => d(e3.email))), "R", 0, (e2) => e2 instanceof i.o && (0, s.P)(e2).includes("guest_invites_restricted"), "p", 0, (e2, i2) => !i2.has(d(e2)), "z", 0, r, "g", 0, ({ emails: e2, resolvedUsers: i2, isBlockedGuest: s2, toast: d2 }) => {
    0 !== e2.filter((e3) => (0, a.validate)(e3)).map((e3) => i2.find((i3) => r(i3.email, e3)) ?? { email: e3 }).filter((e3) => s2(e3)).length && d2({ title: t.X._({ id: "GX-G4b" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
  }]);
}, 380408, (e) => {
  "use strict";
  e.i(185340);
  var i = e.i(976154), t = e.i(180939), a = e.i(854097);
  e.s(["f", 0, (e2) => {
    let s = e2?.contentType === i.xF.Html, d = (0, t.x)(e2) && !s, r = (0, a.I)(e2);
    return { workspaceAllowsAccessLink: d, hasExistingLink: r, isPreexisting: !d && r, isAccessLinkDisabledByWorkspace: !d && !r, isAccessLinkHidden: s && !r };
  }]);
}, 465836, (e) => {
  "use strict";
  var i = e.i(749e3);
  e.i(615835);
  var t = e.i(25747), a = e.i(994633);
  e.s(["f", 0, (e2) => {
    let { user: s } = (0, t.G)(), d = (0, a.r)("comment", e2), r = (0, a.r)("view", e2), l = (0, i.f)("view", e2), n = (0, i.f)("edit", e2), o = (0, i.f)("manage", e2), c = !!(e2?.workspace && s?.workspaceMemberships?.some((i2) => i2.workspace?.id === e2.workspace?.id && !i2.disabled && (0, t.k)(i2))), u = !!(s && e2?.collaborators?.some((e3) => e3.user.id === s.id)), m = !!(s && e2?.permissions?.some((e3) => "user" === e3.subjectType && e3.subjectId === s.id));
    return { canComment: d, canView: r, canEdit: n, canManageFile: o, canOpenSharePanel: n || l && (c || u || m) };
  }]);
}, 237775, (e) => {
  "use strict";
  var i = e.i(976403), t = e.i(317527);
  let a = (e2) => "string" == typeof e2 && t.n.includes(e2);
  e.s(["z", 0, (e2) => {
    let [, t2] = e2.split("#"), [, s] = (t2 ?? "").split("?");
    if (!s) return "all";
    let d = new URLSearchParams(s).get(i.u);
    return a(d) ? d : "all";
  }, "F", 0, (e2) => "all" === e2 ? i.e : `${i.e}?${i.u}=${e2}`, "C", 0, (e2) => !!e2?.isTemplate, "i", 0, a]);
}]);
