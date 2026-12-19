;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="99218f40-75b2-9e0a-8190-e06c6124f581")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,321872,e=>{"use strict";var i=e.i(75495);e.s(["f",()=>i.f])},9765,e=>{"use strict";let i,t,a,s;e.i(723844);var d=e.i(294608),r=e.i(227350),l=e.i(191788),n=e.i(124896),o=e.i(875748),c=e.i(650292),u=e.i(990820);let m={status:"idle",files:[],fetchedAt:0},p=e=>({ref:(0,d.f)((0,r.f)({fileId:e.fileId,pageId:e.mainPageId})),fileId:e.fileId,role:e.role,archived:e.archived??!1,title:e.title,updatedAt:Date.parse(e.updatedTime)}),f=(i=(void 0)??u.H,t=new Set,a=new Set,s=new Map,(0,o.f)((e,d)=>{let r=d=>{t.add(d),e(e=>({provenance:{...e.provenance,[d]:{...e.provenance[d]??m,status:"ready"===(e.provenance[d]??m).status?"ready":"loading"}}})),i(d).then(i=>{let t=i.map(p);s.delete(d),e(e=>({provenance:{...e.provenance,[d]:{status:"ready",files:t,fetchedAt:Date.now()}}}))}).catch(i=>{console.warn(`[session-resources] provenance fetch failed (session=${d})`,i),e(e=>({provenance:{...e.provenance,[d]:{...e.provenance[d]??m,status:"error",fetchedAt:Date.now()}}}))}).finally(()=>{t.delete(d),a.delete(d)&&r(d)})};return{provenance:{},resolve:e=>{if(!(0,c.Z)()||!e||t.has(e))return;let i=d().provenance[e]??m,a=Date.now(),l="error"===i.status?3e4:3e5,n=s.get(e)??-1/0;"idle"!==i.status&&a-i.fetchedAt<l&&i.fetchedAt>n||r(e)},invalidate:e=>{s.set(e,Date.now()),t.has(e)&&a.add(e)}}})),h=e=>{f.getState().invalidate(e),f.getState().resolve(e)},g=[];e.s(["U",0,e=>e.reduce((e,i)=>"created"!==i.role||i.archived?e:null===e||i.updatedAt>e.updatedAt?i:e,null),"M",0,h,"O",0,(e,i=f)=>{for(let[t,a]of Object.entries(i.getState().provenance))a.files.some(i=>i.fileId===e)&&(i.getState().invalidate(t),i.getState().resolve(t))},"v",0,(e,i)=>{let t=(0,l.useRef)(0);(0,l.useEffect)(()=>{if(0===i)return;let a=()=>{t.current=Date.now(),f.getState().invalidate(e),f.getState().resolve(e)},s=t.current+1e4-Date.now();if(s<=0)return void a();let d=setTimeout(a,s);return()=>clearTimeout(d)},[e,i])},"s",0,e=>{let i=(0,n.f)(f,i=>e?i.provenance[e]:void 0);e&&f.getState().resolve(e);let t=i?.files.filter(e=>"created"===e.role).length??0;return(0,l.useEffect)(()=>{if(!e||t<2)return;let i=setInterval(()=>{"visible"===document.visibilityState&&h(e)},3e4);return()=>clearInterval(i)},[e,t]),i?.files??g}])},50635,e=>{"use strict";var i=e.i(159080);let t=i.f`
  fragment DefaultThemeFontFields on ThemeFont {
    id
    name
    url
  }
`;i.f`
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
`;let a=i.f`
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
`;i.f`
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
`;let s=i.f`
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
`;i.f`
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
`,i.f`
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
`,i.f`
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
`;let d=i.f`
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
`;i.f`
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
`,i.f`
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
`,i.f`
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
`;let r=i.f`
  fragment AccessLinkFields on AccessLink {
    id
    docId
    fileId
    type
    permission
    token
    url
  }
`,l=i.f`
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
`;i.f`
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
`;let n=i.f`
  query GetFileVisibility($id: ID!) {
    file(id: $id) {
      id
      visibility
    }
  }
`;i.f`
  query GetFilePassword($id: ID!) {
    getFilePassword(id: $id)
  }
`,i.f`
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
`,i.f`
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
`,i.f`
  subscription SubscribeToFile($id: ID!) {
    file(id: $id) {
      ... on FileSubscription {
        file {
          ...FileFields
        }
      }
    }
  }
`,i.f`
  mutation archiveFile($id: ID!) {
    archiveFile(id: $id) {
      id
      archived
    }
  }
`,i.f`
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
`,i.f`
  mutation updateFileWorkspaceAccess($id: ID!, $access: Permission) {
    updateFile(input: { id: $id, workspaceAccess: $access }) {
      id
      workspaceAccess
      visibility
    }
  }
`,i.f`
  mutation unarchiveFile($id: ID!) {
    unarchiveFile(id: $id) {
      id
      archived
    }
  }
`,i.f`
  mutation archiveFiles($ids: [ID!]!) {
    archiveFiles(ids: $ids)
  }
`,i.f`
  mutation unarchiveFiles($ids: [ID!]!) {
    unarchiveFiles(ids: $ids)
  }
`,i.f`
  mutation UpdateFileTitle($id: ID!, $title: String!, $titleEdited: Boolean) {
    updateFile(input: { id: $id, title: $title, titleEdited: $titleEdited }) {
      id
      title
      titleEdited
    }
  }
`,i.f`
  mutation UpdateFileTheme($id: ID!, $themeId: ID) {
    updateFile(input: { id: $id, themeId: $themeId }) {
      id
      theme {
        ...DefaultThemeFields
      }
    }
  }
`,i.f`
  mutation UpdateFileMainPage($fileId: ID!, $pageId: ID!) {
    updateFile(input: { id: $fileId, mainPageId: $pageId }) {
      id
      mainPageId
      pages {
        ...MinimalPageFields
      }
    }
  }
`,i.f`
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
`,i.f`
  mutation UpdatePageDescription($id: ID!, $description: String!) {
    updatePage(input: { id: $id, description: $description }) {
      id
      description
      updatedTime
    }
  }
`,i.f`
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
`,i.f`
  mutation UpdatePageOffline($id: ID!, $offline: Boolean!) {
    updatePage(input: { id: $id, offline: $offline }) {
      id
      offline
      updatedTime
    }
  }
`,i.f`
  mutation archivePage($id: ID!) {
    archivePage(id: $id) {
      id
      archived
    }
  }
`,i.f`
  mutation unarchivePage($id: ID!) {
    unarchivePage(id: $id) {
      id
      archived
    }
  }
`,i.f`
  mutation DeletePage($id: ID!) {
    deletePage(id: $id)
  }
`,i.f`
  mutation SetFilePassword($id: ID!, $password: String!) {
    setFilePassword(id: $id, password: $password) {
      id
      visibility
      accessLinks {
        ...AccessLinkFields
      }
    }
  }
`,i.f`
  mutation RemoveFilePassword($id: ID!) {
    removeFilePassword(id: $id) {
      id
      visibility
      accessLinks {
        ...AccessLinkFields
      }
    }
  }
`,i.f`
  mutation UpdateFileSearchIndexing($id: ID!, $enabled: Boolean!) {
    updateSearchEngineIndexing(fileId: $id, enable: $enabled) {
      id
      searchEngineIndexingEnabled
    }
  }
`,i.f`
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
`,i.f`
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
`,i.f`
  mutation ModifyFilePermissions($input: ModifyFilePermissionsInput!) {
    modifyFilePermissions(input: $input) {
      id
      visibility
      permissions {
        ...FileGrantFields
      }
    }
  }
`,i.f`
  mutation EnablePublishing($id: ID!) {
    enablePublishing(id: $id) {
      id
      site {
        id
        enabled
      }
    }
  }
`,i.f`
  mutation DisablePublishing($id: ID!) {
    disablePublishing(id: $id) {
      id
      site {
        id
        enabled
      }
    }
  }
`,i.f`
  mutation DuplicatePage($duplicatePageInput: DuplicatePageInput!) {
    duplicatePage(input: $duplicatePageInput) {
      id
      title
    }
  }
`,i.f`
  mutation AddFileCollaboratorByAccessLink($fileId: ID!) {
    addFileCollaboratorByAccessLink(fileId: $fileId) {
      id
      collaborators {
        ...FileCollaboratorFields
      }
    }
  }
`,i.f`
  mutation FavoriteFile($id: ID!) {
    favoriteFile(id: $id) {
      id
      fileId
      lastViewed
      lastEdited
      favorited
    }
  }
`,i.f`
  mutation UnfavoriteFile($id: ID!) {
    unfavoriteFile(id: $id) {
      id
      fileId
      lastViewed
      lastEdited
      favorited
    }
  }
`,i.f`
  mutation DeleteFile($id: ID!) {
    deleteFile(id: $id)
  }
`,i.f`
  mutation deleteFiles($ids: [ID!]!) {
    deleteFiles(ids: $ids)
  }
`,i.f`
  fragment FileUserUpdate on File {
    fileUser {
      id
      fileId
      lastViewed
      lastEdited
      favorited
    }
  }
`,i.f`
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
`,i.f`
  query GetDocCanvasCards($id: ID!) {
    doc(id: $id) {
      id
      canvasCards
    }
  }
`;let o=i.f`
  mutation CreateFile($input: CreateFileInput!) {
    createFile(input: $input) {
      id
      pages {
        id
      }
    }
  }
`,c=i.f`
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
`;i.f`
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
`,i.f`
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
`,i.f`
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
`,i.f`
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
`,i.f`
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
`,i.f`
  query GetFilePermission($id: ID!) {
    filePermission(id: $id) {
      fileId
      permission
    }
  }
`,i.f`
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
`,i.f`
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
`,i.f`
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
`,i.f`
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
`,i.f`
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
`,i.f`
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
`,e.s(["f",0,o,"I",0,n],50635)},191019,e=>{"use strict";var i=e.i(391398),t=e.i(969641),a=e.i(555145),s=e.i(704077),d=e.i(588183),r=e.i(75495),l=e.i(575329),n=e.i(918228),o=e.i(887527),c=e.i(892194),u=e.i(358280),m=e.i(103104);e.s(["f",0,({fileCount:e,fileTitle:p,isLeavingFolder:f,isMoving:h,onCancel:g,onConfirm:v})=>{let F=(0,c.W)("gray.600","gray.400");return(0,i.jsxs)(d.f,{children:[(0,i.jsx)(l.f,{children:1===e?(0,i.jsx)(u.O,{id:"8JkPXY",values:{fileTitle:p}}):(0,i.jsx)(u.O,{id:"CWLwPg",values:{fileCount:e,GAMMA_ARTIFACT_PROPER_NOUN:m.rS,GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:m.H0}})}),(0,i.jsx)(s.f,{children:(0,i.jsxs)(n.f,{spacing:2,children:[(0,i.jsx)(o.f,{children:(0,i.jsx)(u.O,{id:"-f9UIq",values:{fileCount:e,GAMMA_ARTIFACT_PROPER_NOUN:m.rS,GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:m.H0}})}),f&&(0,i.jsx)(o.f,{fontSize:"sm",color:F,children:(0,i.jsx)(u.O,{id:"G9Ga3C",values:{fileCount:e,GAMMA_ARTIFACT_PROPER_NOUN:m.rS,GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:m.H0}})})]})}),(0,i.jsx)(r.f,{children:(0,i.jsxs)(a.f,{spacing:2,children:[(0,i.jsx)(t.f,{variant:"ghost",isDisabled:h,onClick:g,children:(0,i.jsx)(u.O,{id:"dEgA5A"})}),(0,i.jsx)(t.f,{variant:"solid",isLoading:h,onClick:v,"data-testid":"move-to-folder-confirm",children:(0,i.jsx)(u.O,{id:"QWdKwH"})})]})})]})}])},222655,e=>{"use strict";var i=e.i(391398),t=e.i(533879),a=e.i(98926),s=e.i(620020),d=e.i(358280),r=e.i(408122);e.i(185340);var l=e.i(957481),n=e.i(727961),o=e.i(976154),c=e.i(604486),u=e.i(482239),m=e.i(50635),p=e.i(103104);e.i(734710);var f=e.i(78387),h=e.i(468738);e.i(615835);var g=e.i(25747),v=e.i(176130);let F=e=>e.myPermission===o.LF.Edit||e.myPermission===o.LF.Manage,I=({file:e,folder:i})=>!e.archived&&(null==e.workspace||e.workspace.id===i.workspaceId)&&!!F(i)&&(!e.hasFolder||null!=e.folder&&F(e.folder)),b=({files:e,fileTitle:t,canManageFile:a,folder:s})=>{if(a&&e.every(e=>I({file:e,folder:s})))return;let r=e.length>1,l=s.name;return e.some(e=>e.archived)?r?(0,i.jsx)(d.O,{id:"7gqGHn",values:{GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:p.H0}}):(0,i.jsx)(d.O,{id:"UhxSIh",values:{fileTitle:t}}):e.some(e=>null!=e.workspace&&e.workspace.id!==s.workspaceId)?r?(0,i.jsx)(d.O,{id:"OEiVb6",values:{GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:p.H0}}):(0,i.jsx)(d.O,{id:"KUA6Dr",values:{fileTitle:t}}):F(s)?a?r?(0,i.jsx)(d.O,{id:"WZZoJV",values:{GAMMA_ARTIFACT_PROPER_NOUN:p.rS}}):(0,i.jsx)(d.O,{id:"XBFONC",values:{fileTitle:t}}):r?(0,i.jsx)(d.O,{id:"iiOBPW",values:{GAMMA_ARTIFACT_PROPER_NOUN:p.rS}}):(0,i.jsx)(d.O,{id:"I8on8W",values:{fileTitle:t}}):(0,i.jsx)(d.O,{id:"xDidiF",values:{GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:p.H0,folderName:l}})},$=()=>{let{user:e}=(0,g.G)(),i=(0,u.f)(n.SP,{fetchPolicy:"no-cache"});return async t=>{try{return(await Promise.all(t.map(e=>i({id:e})))).some(({data:i})=>{let t=i.folder?.permissions;return null==t||t.some(i=>i.subjectType!==o.cN.User||i.subjectId!==e?.id)})}catch{return!0}}},T=(e,i)=>{for(let t of i)e.query({query:m.I,variables:{id:t},fetchPolicy:"network-only",returnPartialData:!1}).catch(()=>void 0)};e.s(["W",0,(e,i)=>e.canManageFile&&(e.bulkFiles??[e.file]).every(e=>I({file:e,folder:i})),"_",0,(e,t,a)=>null!=a&&null!=e.workspace&&e.workspace.id!==a?(0,i.jsx)(d.O,{id:"Pt_rYF",values:{GAMMA_ARTIFACT_PROPER_NOUN:p.rS}}):t?!e.hasFolder||null!=e.folder&&F(e.folder)?void 0:(0,i.jsx)(d.O,{id:"gZjoIT",values:{GAMMA_ARTIFACT_PROPER_NOUN:p.rS}}):(0,i.jsx)(d.O,{id:"q6vJ_a",values:{GAMMA_ARTIFACT_PROPER_NOUN:p.rS}}),"R",0,(e,i)=>b({files:e.bulkFiles??[e.file],fileTitle:(0,v.J)(e.file.title),canManageFile:e.canManageFile,folder:i}),"A",0,b,"D",0,()=>{let e=$();return{canMoveChangeAccess:async({files:i,folderId:t})=>!!i.some(e=>e.hasFolder&&!e.folder)||e([...new Set([...t?[t]:[],...i.flatMap(e=>e.folder?[e.folder.id]:[])])])}},"P",0,()=>{let e=(0,s.f)(),i=(0,h.T)(),d=(0,a.f)(),[o,{loading:u}]=(0,n.uG)();return{moveFilesToFolder:async({workspaceId:a,fileIds:s,folder:n})=>{let u=n.name;try{await o({variables:{input:{workspaceId:a,fileIds:s,folderId:n.id}},refetchQueries:["GetFolders","GetFileFolder","GetCurrentPage","GetFile"],update:e=>{(0,c.A)(e,s,n)}}),T(d,s)}catch(a){let i=a instanceof t.o&&(0,l.P)(a).includes("invalid_file_id");return e({title:1===s.length?r.X._({id:"LtOh78",values:{folderName:u}}):r.X._({id:"TmT2Va",values:{GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:p.H0,folderName:u}}),description:i?r.X._({id:"OEiVb6",values:{GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:p.H0}}):void 0,status:"error",duration:5e3,position:"top"}),!1}for(let e of s)i?.track(f.o.FOLDERS_GAMMA_MOVED,{workspace_id:a,file_id:e,folder_id:n.id});return e({title:1===s.length?r.X._({id:"TJzpeu",values:{folderName:u}}):r.X._({id:"iUffMe",values:{0:s.length,GAMMA_ARTIFACT_PROPER_NOUN:p.rS,folderName:u,GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:p.H0}}),status:"success",duration:3e3,position:"top",isClosable:!0}),!0},isMoving:u}},"h",0,()=>{let e=$();return{canRemoveChangeAccess:({folderId:i})=>e([i])}},"V",0,()=>{let e=(0,s.f)(),i=(0,h.T)(),t=(0,a.f)(),[d,{loading:l}]=(0,n.uG)();return{removeFilesFromFolder:async({workspaceId:a,fileIds:s})=>{try{await d({variables:{input:{workspaceId:a,fileIds:s}},refetchQueries:["GetFolders","GetFileFolder","GetCurrentPage","GetFile"],update:e=>{(0,c.A)(e,s,null)}}),T(t,s)}catch{return e({title:r.X._({id:"BcsYbt"}),status:"error",duration:3e3,position:"top"}),!1}for(let e of s)i?.track(f.o.FOLDERS_GAMMA_REMOVED,{workspace_id:a,file_id:e});return e({title:1===s.length?r.X._({id:"653ByO"}):r.X._({id:"wyVdBk",values:{0:s.length,GAMMA_ARTIFACT_PROPER_NOUN:p.rS,GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:p.H0}}),status:"success",duration:3e3,position:"top"}),!0},isRemoving:l}}])},210406,716004,50219,852888,882167,e=>{"use strict";var i=e.i(391398),t=e.i(555145),a=e.i(864860),s=e.i(7820),d=e.i(887527);e.i(828525);var r=e.i(315261),l=e.i(358280),n=e.i(408122),o=e.i(191788);e.i(144786);var c=e.i(849187),u=e.i(103104),m=e.i(792565);e.s(["u",0,function({checked:e,onChange:c}){let m=(0,o.useId)();return void 0===e?null:(0,i.jsxs)(t.f,{w:"100%",children:[(0,i.jsx)(d.f,{as:"label",htmlFor:m,children:(0,i.jsx)(l.O,{id:"DWevCM"})}),(0,i.jsx)(r.f,{label:n.X._({id:"P-rhBb",values:{POWERPOINT_PROPER_NOUN:u.Nm}})}),(0,i.jsx)(a.f,{}),(0,i.jsx)(s.f,{id:m,isChecked:e,onChange:e=>c(e.target.checked)})]})},"S",0,function(){let e=(0,c.S)("pptxNativeCharts"),[i,t]=(0,m.j)("exportPptxNativeCharts",!0);return[e?i:void 0,t]}],210406);var p=e.i(428683),f=e.i(969641),h=e.i(613616),g=e.i(676828),v=e.i(775493),F=e.i(704077),I=e.i(112010),b=e.i(588183),$=e.i(751827),T=e.i(918228),_=e.i(892194),y=e.i(654656),P=e.i(524473),D=e.i(541075),x=e.i(534904);e.i(832019);var A=e.i(736386);e.i(734710);var w=e.i(78387);let C=({showBadge:e,label:t})=>{let a=(0,_.W)("white","gray.700"),s=(0,_.W)("blackAlpha.200","whiteAlpha.200"),r=(0,_.W)("gray.200","gray.500"),n=(0,_.W)("gray.300","gray.400"),o=(0,_.W)("gray.600","gray.400");return(0,i.jsxs)(y.f,{spacing:2,flex:1,children:[(0,i.jsxs)(p.f,{bg:a,borderWidth:"1px",borderColor:s,borderRadius:"lg",w:"100%",h:"120px",position:"relative",overflow:"hidden",p:4,shadow:"sm",children:[(0,i.jsx)(p.f,{bg:n,h:"10px",w:"60%",borderRadius:"sm",mb:2}),(0,i.jsx)(p.f,{bg:r,h:"6px",w:"80%",borderRadius:"sm",mb:1.5}),(0,i.jsx)(p.f,{bg:r,h:"6px",w:"70%",borderRadius:"sm",mb:1.5}),(0,i.jsx)(p.f,{bg:r,h:"6px",w:"50%",borderRadius:"sm"}),e&&(0,i.jsx)(h.f,{position:"absolute",bottom:2,insetEnd:2,bg:"blue.950",color:"white",fontSize:"2xs",px:2,py:.5,borderRadius:"sm",alignItems:"center",gap:1,children:(0,i.jsx)(d.f,{fontWeight:"medium",letterSpacing:"tight",children:(0,i.jsx)(l.O,{id:"vo61Ld",values:{GAMMA_PROPER_NOUN:u.Wk}})})})]}),(0,i.jsx)(p.f,{fontSize:"xs",fontWeight:"medium",color:o,children:t})]})};e.s(["f",0,({isOpen:e,onClose:a,formatLabel:s})=>{let{openUpsellModal:r}=(0,A.l)(),n=(0,_.W)("linear-gradient(to bottom, var(--chakra-colors-purple-50), var(--chakra-colors-white))","linear-gradient(to bottom, #2d2545, #1e1a2e)"),o=(0,_.W)("blue.950","blue.50"),c=(0,_.W)("gray.900","gray.200"),m=(0,_.W)("gray.400","gray.500");return(0,i.jsxs)(v.n,{isOpen:e,onClose:a,size:"md",children:[(0,i.jsx)($.f,{}),(0,i.jsxs)(b.f,{borderRadius:"xl",background:n,overflow:"hidden",children:[(0,i.jsx)(I.f,{}),(0,i.jsx)(F.f,{px:6,pt:6,pb:6,children:(0,i.jsxs)(T.f,{spacing:5,children:[(0,i.jsxs)(T.f,{spacing:2,children:[(0,i.jsx)(g.f,{as:"h2",size:"md",fontWeight:600,color:o,children:(0,i.jsx)(l.O,{id:"5U3SD1",values:{formatLabel:s}})}),(0,i.jsx)(d.f,{fontSize:"sm",fontWeight:500,color:c,children:(0,i.jsx)(l.O,{id:"eBqY4U",values:{GAMMA_PROPER_NOUN:u.Wk}})})]}),(0,i.jsxs)(t.f,{spacing:3,justify:"center",align:"start",children:[(0,i.jsx)(C,{showBadge:!0,label:(0,i.jsx)(i.Fragment,{children:u.$b})}),(0,i.jsx)(h.f,{alignSelf:"center",color:m,pt:2,children:(0,i.jsx)(D.f,{icon:P.t6})}),(0,i.jsx)(C,{showBadge:!1,label:(0,i.jsxs)(t.f,{spacing:1,children:[(0,i.jsx)(d.f,{as:"span",children:u.cb}),(0,i.jsx)(x.D,{product:"plus"})]})})]}),(0,i.jsxs)(T.f,{spacing:4,children:[(0,i.jsx)(f.f,{variant:"solid",onClick:()=>{a(),r({segmentEvent:w.o.GAMMA_PRO_UPSELL_EXPORT_BADGE_INTERSTITIAL,upsellLocation:"exportBadgeInterstitial",targetFeature:"hide_gamma_badge"})},children:(0,i.jsx)(l.O,{id:"zHKio2"})}),(0,i.jsx)(f.f,{variant:"link",size:"sm",onClick:a,children:(0,i.jsx)(l.O,{id:"1QfxQT"})})]})]})})]})]})}],716004);var k=e.i(40317),j=e.i(404529),S=e.i(531768),R=e.i(418755),O=e.i(551880),E=e.i(650292);e.s(["f",0,({variant:e})=>{let t=(0,R.g)(O.CM);return(0,i.jsxs)(k.f,{status:"warning",borderRadius:"md",children:[(0,i.jsx)(S.f,{}),(0,i.jsx)(j.f,{fontSize:"sm",children:"allCards"===e?"slide"===t?(0,i.jsx)(l.O,{id:"SJ_WZK",values:{PPTX_EXPORT_CARD_LIMIT:E.g}}):(0,i.jsx)(l.O,{id:"-B0wqD",values:{PPTX_EXPORT_CARD_LIMIT:E.g}}):"slide"===t?(0,i.jsx)(l.O,{id:"aoQc8P",values:{PPTX_EXPORT_CARD_LIMIT:E.g}}):(0,i.jsx)(l.O,{id:"nBEfwu",values:{PPTX_EXPORT_CARD_LIMIT:E.g}})})]})}],50219);var U=e.i(406112),G=e.i(180939),M=e.i(468738);e.i(615835);var N=e.i(994633),L=e.i(25747),B=e.i(907839);let X=["pdf","pptx"];e.s(["f",0,({format:e,fileWorkspace:i})=>{let t=(0,c.S)("exportBadgeUpsell"),a=(0,G.r)(i),s=(0,N.r)("admin",i),{currentWorkspace:d}=(0,L.G)(),r=!!i?.id&&d?.id===i.id,l=(0,M.T)(),n=t&&!1===a&&s&&r&&X.includes(e),[u,p]=(0,m.j)(B.f.exportBadgeUpsellAttempts,0),{isOpen:f,onOpen:h,onClose:g}=(0,U.f)(),v=(0,o.useCallback)(()=>{if(!n)return;let i=u+1;p(i),2===i&&(l?.track(w.o.EXPORT_BADGE_INTERSTITIAL_VIEWED,{format:e,upsellLocation:"exportBadgeInterstitial"}),h())},[n,u,p,l,e,h]);return{isEligibleForBadgeUpsell:n,isUpsellOpen:f,onUpsellClose:g,handleExportAttempt:v}}],852888),e.i(75524);var W=e.i(353865);e.s(["f",0,e=>{let i=e?.state.doc;return(0,o.useMemo)(()=>{if(!i)return!1;let e=i.firstChild;if(!e)return!1;let t=0;return e.forEach(e=>{(0,W.U)(e)&&t++}),t>E.g},[i])}],882167)},505319,781332,698282,e=>{"use strict";var i=e.i(408122);e.i(21676);var t=e.i(976154);let a=e=>{switch(e){case t.LF.Manage:return i.X._({id:"faIzyA"});case t.LF.Edit:return i.X._({id:"URPLGF"});case t.LF.Comment:return i.X._({id:"zwtxy4"});case t.LF.View:return i.X._({id:"oDSmGs"})}},s=e=>{let t=a(e);return i.X._({id:"Y3iard",values:{ability:t}})},d=e=>{if("workspace"===e.via)return i.X._({id:"Dzgkan"});if(!e.folderName)return i.X._({id:"j04Oj0"});let t=e.folderName;return i.X._({id:"tNQkPc",values:{folderName:t}})},r=e=>"onlyManager"===e?i.X._({id:"0q0LJR"}):i.X._({id:"LHMpn_"});e.s(["Y",0,(e,t)=>{let s=a(t.permission),r=d(t);return i.X._({id:"z5nphN",values:{personName:e,ability:s,accessSource:r}})},"$",0,e=>{if(e instanceof Error)return e.message.includes("Grant Full Access to a workspace member first")?r("onlyWorkspaceManager"):e.message},"B",0,()=>i.X._({id:"lzunG0"}),"f",0,e=>{let a=(e=>{switch(e){case t.LF.Manage:return i.X._({id:"qHjP39"});case t.LF.Edit:return i.X._({id:"x-iy-T"});case t.LF.Comment:return i.X._({id:"Zy-AQz"});case t.LF.View:return i.X._({id:"ihPQra"})}})(e.permission),s=d(e);return`${a} ${s}`},"m",0,e=>{let t;return"workspace"===e.via?s(e.permission):(t=a(e.permission),i.X._({id:"RQRZL7",values:{ability:t}}))},"F",0,s,"R",0,r,"P",0,(e,t)=>{let s=a(t.permission),r=d(t);return i.X._({id:"REWKNd",values:{personName:e,ability:s,accessSource:r}})}],505319);var l=e.i(391398),n=e.i(718899),o=e.i(854097);e.s(["f",0,({file:e,inheritedPermission:i,disabledOptions:t=[],...a})=>(0,l.jsx)(n.y,{...a,disabledOptions:[...t,...(0,o.N)(e?.contentType,i)],descriptions:(0,o.a)(e?.contentType)})],781332);var c=e.i(555145),u=e.i(918228),m=e.i(887527),p=e.i(358280),f=e.i(191788);e.i(185340);var h=e.i(727961),g=e.i(264714),v=e.i(611637);let F=(e,i)=>{let t=new Set(i);return(e?.search??[]).filter(e=>"Group"===e.__typename&&!t.has(e.id))};e.s(["f",0,({group:e,truncate:i=!1})=>(0,l.jsxs)(c.f,{spacing:3,minW:i?0:void 0,children:[(0,l.jsx)(v.f,{icon:g.X}),(0,l.jsxs)(u.f,{spacing:0,textAlign:"start",minW:i?0:void 0,children:[(0,l.jsx)(m.f,{noOfLines:i?1:void 0,wordBreak:i?"break-all":void 0,children:e.name}),(0,l.jsx)(m.f,{fontSize:"xs",color:"gray.600",children:(0,l.jsx)(p.O,{id:"pkIIls",values:{0:e.memberCount??0}})})]})]}),"i",0,({query:e,workspaceId:i,excludedGroupIds:t,skip:a=!1})=>{let{data:s,previousData:d,loading:r}=(0,h.jU)({variables:{query:e,workspaceId:i},skip:a});return{groups:(0,f.useMemo)(()=>F(s,t),[s,t]),previousGroups:(0,f.useMemo)(()=>F(d,t),[d,t]),loading:r}}],698282)},673707,e=>{"use strict";var i=e.i(391398),t=e.i(428683),a=e.i(969641),s=e.i(53158),d=e.i(721455),r=e.i(148318),l=e.i(932786),n=e.i(285042),o=e.i(704273),c=e.i(935020),u=e.i(918228),m=e.i(887527),p=e.i(892194),f=e.i(524473),h=e.i(541075);e.i(828525);var g=e.i(896620),v=e.i(408122),F=e.i(203828),I=e.i(25747),b=e.i(718899),$=e.i(933278),T=e.i(854097);let _=({request:{pendingRequest:e,deniedRequest:T,requestAccess:_,isRequesting:y},currentPermission:P,buttonProps:D,fixedPermission:x,iconOnly:A=!1,fullWidth:w=!1,descriptions:C=b.b,disabledOptions:k=[]})=>{let{userStatus:j}=(0,I.G)(),{push:S}=(0,F.useRouter)(),R=(0,p.W)("gray.200","gray.700"),O=(0,p.W)("gray.700","gray.200"),E=(0,$.S)(P);if(0===E.length)return null;let U=e=>w?(0,i.jsx)(s.f,{size:10,bg:R,color:O,children:(0,i.jsx)(h.f,{icon:e})}):(0,i.jsx)(h.f,{icon:e}),G=U(f.md),M={variant:"ghost",size:"sm",...A?{padding:0}:{leftIcon:G},...w?{width:"100%",size:"md",height:"auto",paddingInline:0,iconSpacing:2,fontWeight:"normal",color:"inherit"}:{},...D},N=e=>A?G:w?(0,i.jsx)(t.f,{as:"span",display:"block",textAlign:"start",children:e}):e;if("loggedOut"===j){let e=v.X._({id:"TzV2Jt"});return(0,i.jsx)(a.f,{...M,"aria-label":e,onClick:()=>S(`/signin?redirect_to=${encodeURIComponent(window.location.href)}`),"data-testid":"request-access-signin",children:N(e)})}if(e){let t=b.b[e.permission].title(),s=U(f.Ld),d=v.X._({id:"1RVBJe"});return(0,i.jsx)(g.f,{label:v.X._({id:"I6lTNq",values:{pendingLevel:t}}),placement:"bottom",children:(0,i.jsx)(a.f,{...M,...A?{}:{leftIcon:s},"aria-label":d,isDisabled:!0,"data-testid":"request-access-pending",children:A?s:N(d)})})}let L=T?v.X._({id:"45F42e"}):v.X._({id:"6UU85f"});if(x)return(0,i.jsx)(a.f,{...M,"aria-label":L,isLoading:y,onClick:()=>_(x),"data-testid":"request-access-button",children:N(L)});let B=T?C[T.permission].title():null;return(0,i.jsxs)(d.k,{isLazy:!0,strategy:"fixed",children:[(0,i.jsx)(r.f,{as:a.f,...M,"aria-label":L,rightIcon:A?void 0:(0,i.jsx)(h.f,{icon:f.dH}),isDisabled:y,"data-testid":"request-access-menu",children:N(L)}),(0,i.jsx)(c.f,{children:(0,i.jsx)(o.f,{zIndex:"modalPopover",textAlign:"start",children:(0,i.jsx)(l.f,{title:B?v.X._({id:"BoOSwx",values:{deniedLevel:B}}):v.X._({id:"OlFf9i"}),children:E.map(e=>{let t=k.find(i=>i.permission===e)?.reason;return(0,i.jsx)(g.f,{label:t,"aria-label":t,isDisabled:!t,allowMobileTouch:!!t,placement:"right",children:(0,i.jsx)(n.f,{alignItems:"start",isDisabled:!!t,isFocusable:!!t,onClick:t?void 0:()=>_(e),"data-testid":`request-access-${e}`,children:(0,i.jsxs)(u.f,{spacing:0,children:[(0,i.jsx)(m.f,{children:C[e].title()}),(0,i.jsx)(m.f,{fontSize:"sm",color:"gray.500",children:C[e].description()})]})})},e)})})})})]})};e.s(["D",0,_,"s",0,({file:e,source:t,...a})=>{let s=(0,$.z)({file:e,source:t});return e.archived?null:(0,i.jsx)(_,{request:s,descriptions:(0,T.a)(e.contentType),disabledOptions:(0,T.N)(e.contentType),...a})}])},179261,e=>{"use strict";var i=e.i(892194),t=e.i(620020),a=e.i(408122),s=e.i(191788);e.i(185340);var d=e.i(727961),r=e.i(976154);e.i(989619);var l=e.i(180939);e.i(734710);var n=e.i(78387),o=e.i(468738),c=e.i(608810),u=e.i(854097);let m=(e,i)=>({__typename:"FileCollaborator",fileId:i,permission:e.permission,guest:e.guest??!1,accessLinkId:e.accessLinkId,user:(0,c.f)(e.user)});e.s(["b",0,()=>{let[e,{loading:i}]=(0,d.dg)(),[t,{loading:a}]=(0,d.pt)();return{addCollaborators:(0,s.useCallback)((i,t)=>{let a=new Map,s=new Map;for(let e of t)"id"in e?a.set(e.id,e):s.set(e.email,e.permission);let d=t.map(e=>"id"in e?{userId:e.id,permission:e.permission}:{email:e.email,permission:e.permission});return e({variables:{id:i.id,collaborators:d},optimisticResponse:{addFileCollaborators:{id:i.id,__typename:"File",visibility:i.visibility??void 0,collaborators:[...i.collaborators.map(e=>{let t=a.get(e.user.id);return t?(a.delete(e.user.id),{...m(e,i.id),permission:t.permission}):m(e,i.id)}),...[...a.values()].map(e=>({__typename:"FileCollaborator",fileId:i.id,permission:e.permission,guest:e.guest??!1,accessLinkId:void 0,user:{__typename:"User",id:e.id,displayName:e.displayName??void 0,email:e.email??void 0,profileImageUrl:e.profileImageUrl??void 0}}))],invitations:[...i.invitations.map(e=>{let i=s.get(e.email);return i?(s.delete(e.email),{...e,__typename:"FileInvitation",permission:i}):{...e,__typename:"FileInvitation"}}),...[...s.entries()].map(([e,t])=>({__typename:"FileInvitation",id:`__tmp:${Math.random().toString()}`,fileId:i.id,email:e,permission:t}))]}}})},[e]),removeCollaborators:(0,s.useCallback)((e,i)=>{let a=new Set,s=new Set;for(let e of i)"userId"in e?a.add(e.userId):s.add(e.email);return t({variables:{id:e.id,collaborators:i},optimisticResponse:{removeFileCollaborators:{id:e.id,__typename:"File",visibility:e.visibility??void 0,collaborators:e.collaborators.filter(e=>!a.has(e.user.id)).map(i=>m(i,e.id)),invitations:e.invitations.filter(e=>!s.has(e.email)).map(e=>({...e,__typename:"FileInvitation"}))}}})},[t]),loading:i||a}},"c",0,()=>{let e=(0,o.T)(),[i,{loading:t}]=(0,d.e2)(),a=(0,s.useCallback)((e,t,a)=>i({variables:{input:{fileId:e.id,add:t.map(e=>({subjectType:r.cN.Group,subjectId:e,permission:a}))}}}),[i]),l=(0,s.useCallback)(async(i,t,s)=>{let d=await a(i,t,s);for(let a of t)e?.track(n.o.SHARING_GROUP_ADDED,{workspace_id:i.workspace?.id,resource_type:"gamma",resource_id:i.id,group_id:a,permission:s});return d},[e,a]);return{setGroupPermissions:a,addGroups:l,removeGroup:(0,s.useCallback)(async(t,a)=>{let s=await i({variables:{input:{fileId:t.id,remove:[{subjectType:r.cN.Group,subjectId:a}]}}});return e?.track(n.o.SHARING_GROUP_REMOVED,{workspace_id:t.workspace?.id,resource_type:"gamma",resource_id:t.id,group_id:a}),s},[e,i]),loading:t}},"f",0,({file:e,pageId:i,onPasswordSaved:r,onPasswordRemoved:l})=>{let c=(0,o.T)(),m=(0,t.f)(),p=(0,u.R)(e),[f,h]=(0,s.useState)(""),[g,v]=(0,s.useState)(""),[F,I]=(0,s.useState)(!1),[b,{loading:$,data:T}]=(0,d.Ta)(),[_,{loading:y}]=(0,d.zO)(),[P,{loading:D}]=(0,d.A_)(),x=T?.getFilePassword;(0,s.useEffect)(()=>{e?.id&&p&&b({variables:{id:e.id},fetchPolicy:"network-only",nextFetchPolicy:"network-only"})},[p,e?.id,b]),(0,s.useEffect)(()=>{h(x??"")},[x]),(0,s.useEffect)(()=>{p||I(!1)},[p]);let A=(0,s.useCallback)(()=>{v("")},[]),w=(0,s.useCallback)(async()=>{if(e){if(f.length<4||f.length>64)return void v(a.X._({id:"S04MAD",values:{MIN_PASSWORD_LENGTH:4,MAX_PASSWORD_LENGTH:64}}));await _({variables:{id:e.id,password:f},refetchQueries:["GetFilePassword"],awaitRefetchQueries:!0}),c?.track(n.o.DOC_PASSWORD_ENABLED,{doc_id:i,file_id:e.id}),m({title:a.X._({id:"7ssMmF"}),status:"success",duration:3e3,isClosable:!0,position:"top"}),r?.()}},[e,f,_,c,i,m,r]),C=(0,s.useCallback)(async()=>{e&&(await P({variables:{id:e.id},refetchQueries:["GetFilePassword"]}),c?.track(n.o.DOC_PASSWORD_DISABLED,{doc_id:i,file_id:e.id}),m({title:a.X._({id:"UbegbY"}),status:"info",duration:3e3,isClosable:!0,position:"top"}),h(""),I(!1),l?.())},[e,P,c,i,m,l]);return{hasPassword:p,passwordValue:f,setPasswordValue:h,storedPassword:x,isSettingPassword:F,setIsSettingPassword:I,errorMessage:g,clearError:A,savePassword:w,removePassword:C,isLoading:$||y||D,isGettingPassword:$,isSavingPassword:y,isRemovingPassword:D,isSaveDisabled:f===x}},"N",0,e=>{let i=e.pages,t=e.archivedPages,[a,d]=(0,s.useMemo)(()=>{let e=new Set(t);return i.reduce((i,t)=>(e.has(t)||i[+t.offline].push(t),i),[[],[]])},[i,t]);return{online:a,offline:d}},"j",0,({file:e})=>{let i=(0,u.R)(e),t=!!e?.searchEngineIndexingEnabled,a=(0,l.m)("password_protected_docs",e?.workspace),s=(0,l.m)("search_engine_indexing",e?.workspace),d=!e||!!e.site?.enabled&&!i;return{hasPassword:i,hasSearchIndex:t,canSetPassword:a,canEnableIndexing:s,hidePassword:d}},"k",0,()=>({bg:(0,i.W)("gray.50","gray.800")}),"y",0,function(e){let[i,{loading:t,data:a,refetch:r}]=(0,d.m3)(),l=e?.site?.id;return(0,s.useEffect)(()=>{l&&i({variables:{id:l}})},[l,i]),{site:a?.site,loading:t,refetch:r}}])},179712,e=>{"use strict";var i=e.i(391398),t=e.i(156518),a=e.i(524473),s=e.i(541075),d=e.i(358280);e.s(["f",0,()=>(0,i.jsxs)(t.E,{size:"sm",colorScheme:"gray",flexShrink:0,ps:"1.5",transform:"translateY(-1px)",children:[(0,i.jsx)(t.l,{boxSize:"10px",me:"1.5",as:s.f,icon:a.L}),(0,i.jsx)(t.w,{transform:"translateY(1px)",children:(0,i.jsx)(d.O,{id:"O1wAlQ"})})]})])},317495,e=>{"use strict";var i=e.i(391398),t=e.i(44875),a=e.i(827546),s=e.i(903657),d=e.i(813254),r=e.i(138922),l=e.i(969641),n=e.i(335799),o=e.i(358280),c=e.i(191788);e.s(["f",0,({isOpen:e,isLoading:u=!1,onClose:m,onConfirm:p,children:f,confirmTestId:h})=>{let g=(0,c.useRef)(null);return(0,i.jsx)(t.m,{isOpen:e,leastDestructiveRef:g,onClose:m,children:(0,i.jsx)(r.f,{children:(0,i.jsxs)(t.B,{children:[(0,i.jsx)(d.f,{children:(0,i.jsx)(o.O,{id:"l3VJC_"})}),(0,i.jsx)(a.f,{children:f}),(0,i.jsx)(s.f,{children:(0,i.jsxs)(n.f,{spacing:4,children:[(0,i.jsx)(l.f,{ref:g,onClick:m,children:(0,i.jsx)(o.O,{id:"dEgA5A"})}),(0,i.jsx)(l.f,{variant:"hazardous",isLoading:u,onClick:p,"data-testid":h,children:(0,i.jsx)(o.O,{id:"8yfgyY"})})]})})]})})})}])},252100,e=>{"use strict";var i=e.i(391398),t=e.i(969641),a=e.i(306841),s=e.i(977790),d=e.i(891494),r=e.i(882255),l=e.i(654949),n=e.i(50034),o=e.i(887527),c=e.i(892194),u=e.i(524473),m=e.i(541075);e.i(828525);var p=e.i(896620),f=e.i(358280),h=e.i(103104),g=e.i(47735);e.i(615835);var v=e.i(994633),F=e.i(354641),I=e.i(869557),b=e.i(905377);e.s(["f",0,({email:e,name:$,workspaceName:T,workspaceId:_})=>{let y=(0,v.X)(),P=(0,I.f)(_),D=(0,b.C)(P),x=(0,b.O)(e,D,(0,b.W)(P)),{onOpen:A,onClose:w,isOpen:C}=(0,g.f)({id:"invite-guest-to-workspace"}),k=(0,c.W)(!1,!0),j=k?"gray.800":void 0,S=k?"white":void 0,R=k?"gray.600":void 0,O=k?"var(--chakra-colors-gray-600)":void 0;return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(a.f,{closeOnBlur:!0,children:({onClose:e})=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n.f,{children:(0,i.jsx)(t.f,{leftIcon:(0,i.jsx)(m.f,{icon:u.L}),size:"xs",colorScheme:"gray",me:1,px:2,h:"auto",py:1,children:(0,i.jsx)(f.O,{id:"O1wAlQ"})})}),(0,i.jsxs)(r.f,{color:S,bgColor:j,borderColor:R,children:[(0,i.jsx)(s.f,{bgColor:j,sx:O&&{"--popper-arrow-shadow-color":O}}),(0,i.jsx)(l.f,{fontWeight:"bold",borderColor:R,children:(0,i.jsx)(f.O,{id:"XYV7FR"})}),(0,i.jsxs)(d.f,{children:[(0,i.jsx)(o.f,{fontSize:"sm",children:(0,i.jsx)(f.O,{id:"hJZ5XP",values:{name:$,workspaceName:T,GAMMA_ARTIFACT_PROPER_NOUN_PLURAL:h.H0}})}),(0,i.jsx)(p.f,{isDisabled:y&&!x,label:y?(0,i.jsx)(f.O,{id:"oRQzuO"}):(0,i.jsx)(f.O,{id:"kPU6O6"}),children:(0,i.jsx)(t.f,{isDisabled:!y||x,w:"100%",mt:2,onClick:()=>{A(),e()},children:(0,i.jsx)(f.O,{id:"qVqqmP"})})})]})]})]})}),P&&(0,i.jsx)(F.f,{isOpen:C,onClose:w,workspace:P,canManageWorkspace:y,initialInvites:e?[{email:e}]:void 0})]})}])},402429,e=>{"use strict";var i=e.i(533879),t=e.i(408122),a=e.i(490091),s=e.i(957481);let d=e=>e.trim().toLowerCase(),r=(e,i)=>!!e&&!!i&&d(e)===d(i);e.s(["J",0,e=>new Set(e.map(e=>d(e.email))),"R",0,e=>e instanceof i.o&&(0,s.P)(e).includes("guest_invites_restricted"),"p",0,(e,i)=>!i.has(d(e)),"z",0,r,"g",0,({emails:e,resolvedUsers:i,isBlockedGuest:s,toast:d})=>{0!==e.filter(e=>(0,a.validate)(e)).map(e=>i.find(i=>r(i.email,e))??{email:e}).filter(e=>s(e)).length&&d({title:t.X._({id:"GX-G4b"}),status:"error",duration:5e3,isClosable:!0,position:"top"})}])},380408,e=>{"use strict";e.i(185340);var i=e.i(976154),t=e.i(180939),a=e.i(854097);e.s(["f",0,e=>{let s=e?.contentType===i.xF.Html,d=(0,t.x)(e)&&!s,r=(0,a.I)(e);return{workspaceAllowsAccessLink:d,hasExistingLink:r,isPreexisting:!d&&r,isAccessLinkDisabledByWorkspace:!d&&!r,isAccessLinkHidden:s&&!r}}])},465836,e=>{"use strict";var i=e.i(749e3);e.i(615835);var t=e.i(25747),a=e.i(994633);e.s(["f",0,e=>{let{user:s}=(0,t.G)(),d=(0,a.r)("comment",e),r=(0,a.r)("view",e),l=(0,i.f)("view",e),n=(0,i.f)("edit",e),o=(0,i.f)("manage",e),c=!!(e?.workspace&&s?.workspaceMemberships?.some(i=>i.workspace?.id===e.workspace?.id&&!i.disabled&&(0,t.k)(i))),u=!!(s&&e?.collaborators?.some(e=>e.user.id===s.id)),m=!!(s&&e?.permissions?.some(e=>"user"===e.subjectType&&e.subjectId===s.id));return{canComment:d,canView:r,canEdit:n,canManageFile:o,canOpenSharePanel:n||l&&(c||u||m)}}])},237775,e=>{"use strict";var i=e.i(976403),t=e.i(317527);let a=e=>"string"==typeof e&&t.n.includes(e);e.s(["z",0,e=>{let[,t]=e.split("#"),[,s]=(t??"").split("?");if(!s)return"all";let d=new URLSearchParams(s).get(i.u);return a(d)?d:"all"},"F",0,e=>"all"===e?i.e:`${i.e}?${i.u}=${e}`,"C",0,e=>!!e?.isTemplate,"i",0,a])}]);

//# debugId=99218f40-75b2-9e0a-8190-e06c6124f581